import { COLORS, LAYOUT, TYPOGRAPHY } from '../../constants';

export const styles = {
  // Main container
  container: {
    maxWidth: 900,
    margin: `${LAYOUT.spacing.xxxl}px auto`,
    padding: LAYOUT.spacing.lg
  },

  // Page title
  title: {
    ...TYPOGRAPHY.heading1,
    color: COLORS.primary,
    fontWeight: 700,
    fontSize: 32,
    marginBottom: LAYOUT.spacing.lg,
    textAlign: 'center'
  },

  // Calendar section
  calendarSection: {
    marginBottom: LAYOUT.spacing.xl
  },

  // Events section
  eventsSection: {
    marginTop: LAYOUT.spacing.xl
  },

  eventsTitle: {
    ...TYPOGRAPHY.heading2,
    color: COLORS.primary,
    fontSize: 24,
    marginBottom: LAYOUT.spacing.md
  },

  // Loading and empty states
  loadingText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text.secondary
  },

  emptyText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text.muted,
    fontSize: 16
  }
};