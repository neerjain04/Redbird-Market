// src/pages/DirectPage/styles.js
import { COLORS, LAYOUT, TYPOGRAPHY, BUTTON_STYLES, CARD_STYLES, PAGE_STYLES } from '../../constants';

export const directPageStyles = {
  // Main container
  container: PAGE_STYLES.container,
  content: PAGE_STYLES.content,

  // Chat header
  chatHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.lg,
    marginBottom: LAYOUT.spacing.xl,
    paddingBottom: LAYOUT.spacing.lg,
    borderBottom: `2px solid ${COLORS.border}`
  },

  sellerAvatar: {
    width: '60px',
    height: '60px',
    borderRadius: LAYOUT.borderRadius.full,
    objectFit: 'cover',
    border: `3px solid ${COLORS.primary}`,
    backgroundColor: COLORS.grayLight
  },

  sellerInfo: {
    flex: 1
  },

  sellerName: {
    ...TYPOGRAPHY.heading2,
    color: COLORS.primary,
    marginBottom: LAYOUT.spacing.xs
  },

  // Messages container
  messagesContainer: {
    ...CARD_STYLES.base,
    padding: CARD_STYLES.padding.lg,
    minHeight: '400px',
    maxHeight: '500px',
    overflowY: 'auto',
    marginBottom: LAYOUT.spacing.lg,
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.md
  },

  // Empty state
  emptyState: {
    textAlign: 'center',
    color: COLORS.text.secondary,
    marginTop: LAYOUT.spacing.xxxl,
    ...TYPOGRAPHY.body
  },

  // Message bubble container
  messageContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
    margin: `${LAYOUT.spacing.xs} 0`
  },

  messageContainerSent: {
    justifyContent: 'flex-end'
  },

  messageContainerReceived: {
    justifyContent: 'flex-start'
  },

  // Avatar in messages
  messageAvatarContainer: {
    width: '24px',
    height: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },

  messageAvatar: {
    width: '24px',
    height: '24px',
    borderRadius: LAYOUT.borderRadius.full,
    objectFit: 'cover',
    border: `2px solid ${COLORS.primary}`,
    backgroundColor: COLORS.grayLight
  },

  // Message bubble
  messageBubbleBase: {
    display: 'inline-block',
    padding: '12px 18px',
    borderRadius: '18px',
    ...TYPOGRAPHY.body,
    fontSize: '14px',
    maxWidth: '60%',
    wordBreak: 'break-word'
  },

  messageBubbleSent: {
    backgroundColor: COLORS.primary,
    color: COLORS.white,
    boxShadow: COLORS.shadow
  },

  messageBubbleReceived: {
    backgroundColor: COLORS.grayLight,
    color: COLORS.text.primary,
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
  },

  // Message input form
  inputForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.md
  },

  inputRow: {
    display: 'flex',
    gap: LAYOUT.spacing.md,
    alignItems: 'center'
  },

  messageInput: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: LAYOUT.borderRadius.md,
    border: `2px solid ${COLORS.border}`,
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.2s',
    ':focus': {
      borderColor: COLORS.primary
    }
  },

  sendButton: {
    ...BUTTON_STYLES.primary,
    padding: '12px 24px'
  }
};