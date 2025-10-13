// styles.js
// Shared styles for Market components

import { COLORS, LAYOUT, TYPOGRAPHY, LOADING_STYLES } from '../../constants';

export const styles = {
  container: {
    minHeight: '80vh',
    backgroundColor: COLORS.white,
  },

  content: {
    maxWidth: LAYOUT.maxWidth,
    margin: '0 auto',
    padding: `${LAYOUT.spacing.xxxl} ${LAYOUT.containerPadding}`,
  },

  header: {
    textAlign: 'center',
    marginBottom: LAYOUT.spacing.xxxl,
  },

  title: {
    ...TYPOGRAPHY.heading1,
    color: COLORS.primary,
    marginBottom: LAYOUT.spacing.md,
  },

  subtitle: {
    ...TYPOGRAPHY.body,
    fontSize: '1.125rem',
    color: COLORS.text.secondary,
    marginBottom: 0,
  },

  filtersSection: {
    marginBottom: LAYOUT.spacing.xl,
  },

  listingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: LAYOUT.spacing.lg,
    marginTop: LAYOUT.spacing.lg,
  },

  emptyState: {
    textAlign: 'center',
    padding: LAYOUT.spacing.xxxl,
  },

  emptyTitle: {
    ...TYPOGRAPHY.heading3,
    color: COLORS.text.secondary,
    marginBottom: LAYOUT.spacing.md,
  },

  emptyText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text.muted,
    maxWidth: '400px',
    margin: '0 auto',
  },

  loadingContainer: LOADING_STYLES.container,
  loadingSpinner: LOADING_STYLES.spinner,
  loadingText: LOADING_STYLES.text
};