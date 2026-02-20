import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radius, typography } from '../lib/theme';
import { useSession } from '../lib/authContext';

const fallbackProfile = {
  name: 'Demo Rider',
  email: 'demo@rideshare.com',
  phone: '+91 98765 43210',
  walletBalance: 1520,
  totalRidesAsRider: 18,
  totalRidesAsDriver: 6,
  riderRating: 4.7,
  driverVerified: false,
};

export default function ProfileScreen({ navigation }: any) {
  const { user, logout } = useSession();
  const [isDriver, setIsDriver] = useState(false);
  const profile = { ...fallbackProfile, ...user };

  const handleToggleMode = (mode: boolean) => {
    setIsDriver(mode);
    const newMode = mode ? 'driver' : 'rider';
    Alert.alert('Success', `Mode switched to ${newMode}`);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => logout(),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <MaterialIcons name="person" size={48} color={colors.primary} />
          </View>
          <View style={{ flex: 1, marginLeft: spacing.lg }}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.email}>{profile.email}</Text>
            <View style={styles.statsContainer}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{profile.totalRidesAsRider ?? 0}</Text>
                <Text style={styles.statLabel}>Rides</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{profile.totalRidesAsDriver ?? 0}</Text>
                <Text style={styles.statLabel}>Offered</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{(profile.riderRating ?? 5).toFixed(1)}</Text>
                <Text style={styles.statLabel}>Rating</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Wallet Card */}
        <TouchableOpacity
          style={styles.walletCard}
          onPress={() => navigation.navigate('Wallet')}
        >
          <View style={styles.walletIcon}>
            <MaterialIcons name="account-balance-wallet" size={24} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.walletLabel}>Wallet Balance</Text>
            <Text style={styles.walletAmount}>₹{(profile.walletBalance ?? 0).toFixed(2)}</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color={colors.text.tertiary} />
        </TouchableOpacity>

        {/* Mode Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mode</Text>
          <View style={styles.modeCard}>
            <View style={styles.modeItem}>
              <View style={styles.modeIcon}>
                <MaterialIcons name="directions-car" size={24} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.modeName}>Rider</Text>
                <Text style={styles.modeDesc}>Book rides from drivers</Text>
              </View>
              <Switch
                value={!isDriver}
                onValueChange={(value: boolean) => handleToggleMode(!value)}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.modeItem}>
              <View style={styles.modeIcon}>
                <MaterialIcons name="local-taxi" size={24} color={colors.secondary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.modeName}>Driver</Text>
                <Text style={styles.modeDesc}>Offer rides to others</Text>
              </View>
              <Switch
                value={isDriver}
                onValueChange={(value: boolean) => handleToggleMode(value)}
              />
            </View>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoItem}>
              <MaterialIcons name="phone" size={20} color={colors.primary} />
              <Text style={styles.infoValue}>{profile.phone}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoItem}>
              <MaterialIcons name="email" size={20} color={colors.primary} />
              <Text style={styles.infoValue}>{profile.email}</Text>
            </View>
          </View>
        </View>

        {/* Verification */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Verification</Text>
          <View style={styles.verificationCard}>
            <View style={styles.verificationItem}>
              <MaterialIcons
                name={profile.driverVerified ? 'verified' : 'error'}
                size={20}
                color={profile.driverVerified ? colors.success : colors.warning}
              />
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={styles.verificationTitle}>ID Verification</Text>
                <Text style={styles.verificationStatus}>
                  {profile.driverVerified ? 'Verified' : 'Not verified'}
                </Text>
              </View>
            </View>

            {!profile.driverVerified && (
              <TouchableOpacity style={styles.verifyButton}>
                <Text style={styles.verifyButtonText}>Verify Now</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Additional Options */}
        <View style={styles.section}>
          <View style={styles.optionCard}>
            <TouchableOpacity
              style={styles.optionItem}
              onPress={() => {
                const parent = navigation.getParent?.();
                if (parent) parent.navigate('Messages');
                else navigation.navigate('Messages');
              }}
            >
              <MaterialIcons name="chat" size={20} color={colors.primary} />
              <Text style={styles.optionText}>Messages</Text>
              <MaterialIcons name="chevron-right" size={20} color={colors.text.tertiary} />
            </TouchableOpacity>

            <View style={styles.optionDivider} />

            <TouchableOpacity style={styles.optionItem}>
              <MaterialIcons name="history" size={20} color={colors.primary} />
              <Text style={styles.optionText}>Ride History</Text>
              <MaterialIcons name="chevron-right" size={20} color={colors.text.tertiary} />
            </TouchableOpacity>

            <View style={styles.optionDivider} />

            <TouchableOpacity style={styles.optionItem}>
              <MaterialIcons name="star" size={20} color={colors.primary} />
              <Text style={styles.optionText}>Ratings & Reviews</Text>
              <MaterialIcons name="chevron-right" size={20} color={colors.text.tertiary} />
            </TouchableOpacity>

            <View style={styles.optionDivider} />

            <TouchableOpacity style={styles.optionItem}>
              <MaterialIcons name="security" size={20} color={colors.primary} />
              <Text style={styles.optionText}>Privacy & Safety</Text>
              <MaterialIcons name="chevron-right" size={20} color={colors.text.tertiary} />
            </TouchableOpacity>

            <View style={styles.optionDivider} />

            <TouchableOpacity style={styles.optionItem}>
              <MaterialIcons name="help" size={20} color={colors.primary} />
              <Text style={styles.optionText}>Help & Support</Text>
              <MaterialIcons name="chevron-right" size={20} color={colors.text.tertiary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <MaterialIcons name="logout" size={20} color={colors.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  title: {
    ...typography.heading2,
    color: colors.text.primary,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  profileCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: radius.full,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  email: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.md,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: 2,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  modeCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  modeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  modeIcon: {
    width: 50,
    height: 50,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modeName: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text.primary,
  },
  modeDesc: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
  infoCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  infoValue: {
    ...typography.body,
    color: colors.text.primary,
  },
  verificationCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  verificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  verificationTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text.primary,
  },
  verificationStatus: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginTop: 2,
  },
  verifyButton: {
    backgroundColor: colors.warning,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  verifyButtonText: {
    ...typography.bodySm,
    color: colors.text.inverse,
    fontWeight: '600',
  },
  walletCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  walletIcon: {
    width: 50,
    height: 50,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  walletLabel: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text.primary,
  },
  walletAmount: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.primary,
  },
  optionCard: {
    backgroundColor: colors.background,
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  optionText: {
    flex: 1,
    ...typography.body,
    color: colors.text.primary,
  },
  optionDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.lg,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  logoutText: {
    ...typography.body,
    color: colors.error,
    fontWeight: '600',
  },
});
