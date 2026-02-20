import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radius, typography } from '../lib/theme';
import { useSession } from '../lib/authContext';

type Transaction = {
  _id: string;
  type: string;
  amount: number;
  description: string;
  balanceAfter: number;
  createdAt: number;
};

const quickAmounts = [100, 500, 1000, 2000, 5000];

export default function WalletScreen({ navigation }: any) {
  const { user } = useSession();
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [balance, setBalance] = useState<number>(user?.walletBalance ?? 1520);
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      _id: 'txn-1',
      type: 'wallet_topup',
      amount: 500,
      description: 'Wallet top-up',
      balanceAfter: 1520,
      createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
    },
    {
      _id: 'txn-2',
      type: 'ride_payment',
      amount: 220,
      description: 'Ride payment to Priya',
      balanceAfter: 1020,
      createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
    },
  ]);

  const handleTopUp = async () => {
    const topUpAmount = parseFloat(amount);
    if (isNaN(topUpAmount) || topUpAmount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount');
      return;
    }

    try {
      setIsProcessing(true);
      const newBalance = balance + topUpAmount;
      setBalance(newBalance);
      setTransactions((prev) => [
        {
          _id: `txn-${Date.now()}`,
          type: 'wallet_topup',
          amount: topUpAmount,
          description: `Wallet top-up of ₹${topUpAmount}`,
          balanceAfter: newBalance,
          createdAt: Date.now(),
        },
        ...prev,
      ]);
      Alert.alert('Success', `₹${topUpAmount} added to your wallet`);
      setAmount('');
    } catch (error) {
      Alert.alert('Error', 'Failed to add money. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'wallet_topup':
        return { name: 'add-circle', color: colors.success };
      case 'ride_payment':
        return { name: 'remove-circle', color: colors.error };
      case 'refund':
        return { name: 'refresh', color: colors.success };
      case 'withdrawal':
        return { name: 'remove-circle', color: colors.error };
      default:
        return { name: 'swap-horiz', color: colors.text.secondary };
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>Wallet</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceAmount}>₹{balance.toFixed(2)}</Text>
          <View style={styles.balanceActions}>
            <TouchableOpacity style={styles.balanceAction}>
              <MaterialIcons name="arrow-downward" size={20} color={colors.success} />
              <Text style={styles.balanceActionText}>Add Money</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.balanceAction}>
              <MaterialIcons name="arrow-upward" size={20} color={colors.primary} />
              <Text style={styles.balanceActionText}>Withdraw</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Top Up Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add Money</Text>
          <View style={styles.addMoneyCard}>
            <View style={styles.inputContainer}>
              <Text style={styles.currencySymbol}>₹</Text>
              <TextInput
                style={styles.input}
                placeholder="0"
                value={amount}
                onChangeText={setAmount}
                keyboardType="decimal-pad"
                maxLength={6}
              />
            </View>

            <View style={styles.quickAmounts}>
              {quickAmounts.map((quickAmount) => (
                <TouchableOpacity
                  key={quickAmount}
                  style={styles.quickAmountButton}
                  onPress={() => setAmount(quickAmount.toString())}
                >
                  <Text style={styles.quickAmountText}>+₹{quickAmount}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={[styles.addMoneyButton, isProcessing && styles.buttonDisabled]}
              onPress={handleTopUp}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <ActivityIndicator color={colors.text.inverse} />
              ) : (
                <>
                  <MaterialIcons name="add" size={20} color={colors.text.inverse} />
                  <Text style={styles.addMoneyButtonText}>Add Money</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Transaction History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Transaction History</Text>
          {!transactions || transactions.length === 0 ? (
            <View style={styles.emptyTransactions}>
              <MaterialIcons name="receipt-long" size={48} color={colors.text.tertiary} />
              <Text style={styles.emptyText}>No transactions yet</Text>
            </View>
          ) : (
            transactions.map((txn) => {
              const icon = getTransactionIcon(txn.type);
              const isPositive = txn.type === 'wallet_topup' || txn.type === 'refund';
              return (
                <View key={txn._id} style={styles.transactionItem}>
                  <View style={[styles.transactionIcon, { backgroundColor: `${icon.color}20` }]}>
                    <MaterialIcons name={icon.name as any} size={24} color={icon.color} />
                  </View>
                  <View style={styles.transactionContent}>
                    <Text style={styles.transactionDescription}>{txn.description}</Text>
                    <Text style={styles.transactionDate}>
                      {new Date(txn.createdAt).toLocaleDateString()}
                    </Text>
                  </View>
                  <View style={styles.transactionRight}>
                    <Text
                      style={[
                        styles.transactionAmount,
                        isPositive ? styles.positiveAmount : styles.negativeAmount,
                      ]}
                    >
                      {isPositive ? '+' : '-'}₹{txn.amount.toFixed(2)}
                    </Text>
                    <Text style={styles.transactionBalance}>
                      Bal: ₹{txn.balanceAfter.toFixed(2)}
                    </Text>
                  </View>
                </View>
              );
            })
          )}
        </View>

        <View style={{ height: spacing.lg }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    ...typography.heading3,
    color: colors.text.primary,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  balanceCard: {
    backgroundColor: colors.background,
    borderRadius: radius.xl,
    padding: spacing.xl,
    marginBottom: spacing.lg,
  },
  balanceLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  balanceAmount: {
    ...typography.heading1,
    color: colors.text.primary,
    marginVertical: spacing.sm,
  },
  balanceActions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  balanceAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  balanceActionText: {
    ...typography.bodySm,
    color: colors.text.primary,
  },
  addMoneyCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  currencySymbol: {
    ...typography.heading3,
    color: colors.text.secondary,
  },
  input: {
    flex: 1,
    ...typography.heading3,
    color: colors.text.primary,
    paddingVertical: spacing.lg,
    marginLeft: spacing.sm,
  },
  quickAmounts: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  quickAmountButton: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  quickAmountText: {
    ...typography.bodySm,
    color: colors.primary,
    fontWeight: '600',
  },
  addMoneyButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  addMoneyButtonText: {
    ...typography.body,
    color: colors.text.inverse,
    fontWeight: 'bold',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.lg,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionContent: {
    flex: 1,
  },
  transactionDescription: {
    ...typography.bodySm,
    color: colors.text.primary,
    fontWeight: '500',
  },
  transactionDate: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: 2,
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    ...typography.body,
    fontWeight: 'bold',
  },
  positiveAmount: {
    color: colors.success,
  },
  negativeAmount: {
    color: colors.error,
  },
  transactionBalance: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: 2,
  },
  emptyTransactions: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    backgroundColor: colors.background,
    borderRadius: radius.lg,
  },
  emptyText: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginTop: spacing.md,
  },
});
