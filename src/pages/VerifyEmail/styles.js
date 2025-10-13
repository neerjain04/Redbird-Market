// styles.js
// Shared styles for VerifyEmail components

import { COLORS, LAYOUT, TYPOGRAPHY, BUTTON_STYLES, PAGE_STYLES } from '../../constants';

export const styles = {
  container: {
    ...PAGE_STYLES.container,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '80vh'
  },

  card: {
    ...PAGE_STYLES.content,
    maxWidth: '500px',
    textAlign: 'center',
    border: `2px solid ${COLORS.primary}`,
    borderRadius: '12px',
    padding: '40px 30px',
    backgroundColor: COLORS.white,
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
  },

  header: {
    marginBottom: LAYOUT.spacing.lg
  },

  title: TYPOGRAPHY.heading2,

  statusText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text.secondary
  },

  successText: {
    ...TYPOGRAPHY.body,
    color: COLORS.success,
    fontWeight: '600'
  },

  errorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.error,
    fontWeight: '600'
  },

  errorDetail: {
    ...TYPOGRAPHY.caption,
    color: COLORS.text.secondary,
    marginTop: LAYOUT.spacing.sm
  },

  actionsContainer: {
    display: 'flex',
    gap: LAYOUT.spacing.md,
    justifyContent: 'center',
    marginTop: LAYOUT.spacing.lg
  },

  primaryButton: BUTTON_STYLES.primary,
  secondaryButton: BUTTON_STYLES.secondary,

  helpText: {
    ...TYPOGRAPHY.caption,
    marginTop: LAYOUT.spacing.lg,
    color: COLORS.text.muted
  }
};