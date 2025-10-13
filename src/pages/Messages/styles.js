// Messages/styles.js
// Centralized styles for Messages page components using design system

import { COLORS, LAYOUT, TYPOGRAPHY, CARD_STYLES, PAGE_STYLES } from '../../constants';

export const styles = {
  // Container styles
  container: {
    ...PAGE_STYLES.container
  },

  header: {
    ...PAGE_STYLES.header
  },

  content: {
    ...PAGE_STYLES.content
  },

  title: {
    ...TYPOGRAPHY.heading1
  },

  // Thread list styles
  threadsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.lg
  },

  // Empty state styles
  emptyStateContainer: {
    textAlign: 'center',
    padding: LAYOUT.spacing.xxxl,
    color: COLORS.text.secondary
  },

  emptyStateText: {
    ...TYPOGRAPHY.body,
    fontSize: '18px',
    margin: 0
  },

  // Thread card styles
  threadCard: {
    ...CARD_STYLES.base,
    padding: CARD_STYLES.padding.lg,
    cursor: 'pointer',
    borderLeft: `6px solid ${COLORS.primary}`,
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.lg,
    transition: 'all 0.2s ease',
    '&:hover': {
      ...CARD_STYLES.hover,
      transform: 'translateY(-1px)',
      boxShadow: `0 4px 12px ${COLORS.shadow.medium}`
    }
  },

  // Avatar styles
  avatar: {
    width: '54px',
    height: '54px',
    borderRadius: LAYOUT.borderRadius.full,
    objectFit: 'cover',
    border: `2px solid ${COLORS.primary}`,
    backgroundColor: COLORS.grayLight
  },

  // Thread info styles
  threadInfo: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.xs
  },

  userName: {
    ...TYPOGRAPHY.heading3,
    fontSize: '18px',
    color: COLORS.primary,
    marginBottom: 0
  },

  lastMessageContainer: {
    ...TYPOGRAPHY.body,
    color: COLORS.text.secondary,
    fontSize: '14px',
    marginBottom: LAYOUT.spacing.xs
  },

  lastMessageLabel: {
    fontWeight: '500'
  },

  noMessageText: {
    color: COLORS.text.muted
  },

  timestamp: {
    ...TYPOGRAPHY.caption,
    color: COLORS.text.muted,
    fontSize: '12px'
  }
};