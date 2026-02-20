import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radius, typography } from '../lib/theme';
import { useSession } from '../lib/authContext';

const mockConversations = [
  {
    partner: { _id: 'u2', name: 'Priya Singh', profileImage: '' },
    lastMessage: {
      createdAt: Date.now() - 5 * 60 * 1000,
      text: 'See you at the pickup point!',
      fromUserId: 'u2',
    },
    unreadCount: 2,
  },
  {
    partner: { _id: 'u3', name: 'Amit Verma', profileImage: '' },
    lastMessage: {
      createdAt: Date.now() - 2 * 60 * 60 * 1000,
      text: 'Thanks for the ride!',
      fromUserId: 'demo-user',
    },
    unreadCount: 0,
  },
  {
    partner: { _id: 'u4', name: 'Neha Kapoor', profileImage: '' },
    lastMessage: {
      createdAt: Date.now() - 26 * 60 * 60 * 1000,
      text: 'Can we shift to 7:30?',
      fromUserId: 'u4',
    },
    unreadCount: 1,
  },
];

export default function MessagesScreen({ navigation }: any) {
  const { user } = useSession();
  const conversations = mockConversations;

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const renderConversation = ({ item }: any) => (
    <TouchableOpacity
      style={styles.conversationItem}
      onPress={() =>
        navigation.navigate('Conversation', {
          partnerId: item.partner._id,
          partnerName: item.partner.name,
        })
      }
    >
      <View style={styles.avatar}>
        {item.partner.profileImage ? (
          <Image source={{ uri: item.partner.profileImage }} style={styles.avatarImage} />
        ) : (
          <MaterialIcons name="person" size={32} color={colors.primary} />
        )}
      </View>

      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={styles.partnerName}>{item.partner.name}</Text>
          <Text style={styles.timestamp}>{formatTime(item.lastMessage.createdAt)}</Text>
        </View>
        <View style={styles.messagePreview}>
          <Text
            style={[
              styles.lastMessage,
              item.unreadCount > 0 && styles.unreadMessage,
            ]}
            numberOfLines={1}
          >
            {item.lastMessage.fromUserId === user?.id ? 'You: ' : ''}
            {item.lastMessage.text}
          </Text>
          {item.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadCount}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  if (!conversations || conversations.length === 0) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.title}>Messages</Text>
        </View>
        <View style={styles.emptyContainer}>
          <MaterialIcons name="chat-bubble-outline" size={64} color={colors.text.tertiary} />
          <Text style={styles.emptyText}>No messages yet</Text>
          <Text style={styles.emptySubtext}>
            Start a conversation with your ride partners
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
      </View>

      <FlatList
        data={conversations}
        renderItem={renderConversation}
        keyExtractor={(item: any) => item.partner._id}
        contentContainerStyle={styles.list}
      />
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
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
  },
  title: {
    ...typography.heading2,
    color: colors.text.primary,
  },
  list: {
    paddingVertical: spacing.sm,
  },
  conversationItem: {
    flexDirection: 'row',
    padding: spacing.lg,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  conversationContent: {
    flex: 1,
    justifyContent: 'center',
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  partnerName: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  timestamp: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  messagePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastMessage: {
    ...typography.bodySm,
    color: colors.text.secondary,
    flex: 1,
  },
  unreadMessage: {
    fontWeight: '600',
    color: colors.text.primary,
  },
  unreadBadge: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    marginLeft: spacing.sm,
  },
  unreadCount: {
    ...typography.caption,
    color: colors.text.inverse,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyText: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
    marginTop: spacing.lg,
  },
  emptySubtext: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
});
