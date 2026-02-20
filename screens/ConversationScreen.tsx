import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, radius, typography } from '../lib/theme';
import { useSession } from '../lib/authContext';

const mockConversations: Record<string, any[]> = {
  u2: [
    {
      _id: 'm1',
      fromUserId: 'u2',
      text: 'Hi! Are we still on for 6:00 PM?',
      createdAt: Date.now() - 90 * 60 * 1000,
    },
    {
      _id: 'm2',
      fromUserId: 'demo-user',
      text: 'Yes! I will reach the pickup point 10 minutes early.',
      createdAt: Date.now() - 70 * 60 * 1000,
    },
    {
      _id: 'm3',
      fromUserId: 'u2',
      text: 'Perfect, see you then.',
      createdAt: Date.now() - 65 * 60 * 1000,
    },
  ],
  u4: [
    {
      _id: 'm4',
      fromUserId: 'u4',
      text: 'Can we shift the time to 7:30?',
      createdAt: Date.now() - 26 * 60 * 60 * 1000,
    },
  ],
};

export default function ConversationScreen({ route, navigation }: any) {
  const { partnerId, partnerName } = route.params;
  const { user } = useSession();
  const [messageText, setMessageText] = useState('');
  const flatListRef = useRef<any>(null);

  const initialMessages =
    mockConversations[partnerId] ??
    [
      {
        _id: 'fallback-1',
        fromUserId: partnerId,
        text: 'This is a demo conversation.',
        createdAt: Date.now() - 5 * 60 * 1000,
      },
    ];
  const [messages, setMessages] = useState(initialMessages);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 50);
    }
  }, [messages]);

  const handleSend = () => {
    if (!messageText.trim()) return;

    const newMessage = {
      _id: `local-${Date.now()}`,
      fromUserId: user?.id ?? 'demo-user',
      text: messageText.trim(),
      createdAt: Date.now(),
    };

    setMessages((prev) => [...prev, newMessage]);
    setMessageText('');
    requestAnimationFrame(() => flatListRef.current?.scrollToEnd({ animated: true }));
  };

  const renderMessage = ({ item }: any) => {
    const isMyMessage = item.fromUserId === user?.id;
    const timestamp = new Date(item.createdAt).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    return (
      <View
        style={[
          styles.messageContainer,
          isMyMessage ? styles.myMessageContainer : styles.theirMessageContainer,
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            isMyMessage ? styles.myMessage : styles.theirMessage,
          ]}
        >
          <Text
            style={[
              styles.messageText,
              isMyMessage ? styles.myMessageText : styles.theirMessageText,
            ]}
          >
            {item.text}
          </Text>
          <Text
            style={[
              styles.timestamp,
              isMyMessage ? styles.myTimestamp : styles.theirTimestamp,
            ]}
          >
            {timestamp}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={colors.text.primary} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{partnerName}</Text>
          <Text style={styles.headerStatus}>Online</Text>
        </View>
        <TouchableOpacity style={styles.infoButton}>
          <MaterialIcons name="info-outline" size={24} color={colors.text.primary} />
        </TouchableOpacity>
      </View>

      {/* Messages List */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.content}
        keyboardVerticalOffset={90}
      >
        <FlatList
          ref={flatListRef}
          data={messages || []}
          renderItem={renderMessage}
          keyExtractor={(item: any) => item._id}
          contentContainerStyle={styles.messagesList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <MaterialIcons name="chat" size={48} color={colors.text.tertiary} />
              <Text style={styles.emptyText}>No messages yet</Text>
              <Text style={styles.emptySubtext}>Start the conversation!</Text>
            </View>
          }
        />

        {/* Input Bar */}
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.attachButton}>
            <MaterialIcons name="attach-file" size={24} color={colors.text.secondary} />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={messageText}
            onChangeText={setMessageText}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendButton, !messageText.trim() && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!messageText.trim()}
          >
            <MaterialIcons
              name="send"
              size={24}
              color={messageText.trim() ? colors.primary : colors.text.tertiary}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  backButton: {
    padding: spacing.sm,
  },
  headerInfo: {
    flex: 1,
  },
  headerName: {
    ...typography.body,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  headerStatus: {
    ...typography.caption,
    color: colors.success,
  },
  infoButton: {
    padding: spacing.sm,
  },
  content: {
    flex: 1,
  },
  messagesList: {
    padding: spacing.lg,
    flexGrow: 1,
  },
  messageContainer: {
    marginBottom: spacing.md,
    maxWidth: '75%',
  },
  myMessageContainer: {
    alignSelf: 'flex-end',
  },
  theirMessageContainer: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    padding: spacing.md,
    borderRadius: radius.lg,
  },
  myMessage: {
    backgroundColor: colors.primary,
  },
  theirMessage: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  messageText: {
    ...typography.bodySm,
    lineHeight: 20,
  },
  myMessageText: {
    color: colors.text.inverse,
  },
  theirMessageText: {
    color: colors.text.primary,
  },
  timestamp: {
    ...typography.caption,
    marginTop: spacing.sm,
  },
  myTimestamp: {
    color: colors.text.inverse,
    opacity: 0.8,
    textAlign: 'right',
  },
  theirTimestamp: {
    color: colors.text.secondary,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.md,
  },
  attachButton: {
    padding: spacing.sm,
  },
  input: {
    flex: 1,
    ...typography.body,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    maxHeight: 100,
  },
  sendButton: {
    padding: spacing.sm,
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxl,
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
  },
});
