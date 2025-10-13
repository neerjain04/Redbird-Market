// src/pages/Welcome/styles.js
import { COLORS, LAYOUT, TYPOGRAPHY, BUTTON_STYLES, LOADING_STYLES } from '../../constants';

export const welcomeStyles = {
  // Main container
  container: {
    minHeight: '80vh',
    backgroundColor: COLORS.white,
  },

  // Hero Section
  hero: {
    backgroundColor: COLORS.grayLight,
    padding: `${LAYOUT.spacing.xxxl} ${LAYOUT.containerPadding}`,
    textAlign: 'center',
  },

  heroContent: {
    maxWidth: '800px',
    margin: '0 auto',
  },

  heroTitle: {
    ...TYPOGRAPHY.heading1,
    fontSize: '3rem',
    marginBottom: LAYOUT.spacing.lg,
    color: COLORS.primary,
  },

  heroSubtitle: {
    ...TYPOGRAPHY.body,
    fontSize: '1.25rem',
    color: COLORS.text.secondary,
    marginBottom: LAYOUT.spacing.xl,
    lineHeight: 1.6,
  },

  authButtons: {
    display: 'flex',
    justifyContent: 'center',
    gap: LAYOUT.spacing.md,
    flexWrap: 'wrap',
  },

  // Marketplace Section
  marketplace: {
    padding: `${LAYOUT.spacing.xxxl} ${LAYOUT.containerPadding}`,
  },

  marketplaceContent: {
    maxWidth: LAYOUT.maxWidth,
    margin: '0 auto',
  },

  sectionTitle: {
    ...TYPOGRAPHY.heading2,
    textAlign: 'center',
    marginBottom: LAYOUT.spacing.xl,
  },

  filtersContainer: {
    marginBottom: LAYOUT.spacing.xl,
  },

  // Listings Grid
  listingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: LAYOUT.spacing.lg,
    padding: LAYOUT.spacing.md,
  },

  // Empty State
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

  // Loading state
  loadingContainer: LOADING_STYLES.container,
  loadingSpinner: LOADING_STYLES.spinner,
  loadingText: LOADING_STYLES.text,

  // Auth buttons
  primaryButton: {
    ...BUTTON_STYLES.primary,
    marginRight: LAYOUT.spacing.md
  },

  secondaryButton: BUTTON_STYLES.secondary
};