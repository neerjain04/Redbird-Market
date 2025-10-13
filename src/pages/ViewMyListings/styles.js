// styles.js
// Shared styles for ViewMyListings components

import { COLORS, LAYOUT, TYPOGRAPHY, BUTTON_STYLES, PAGE_STYLES, LOADING_STYLES } from '../../constants';

export const styles = {
  container: PAGE_STYLES.container,
  
  header: PAGE_STYLES.header,
  
  title: TYPOGRAPHY.heading1,
  
  content: PAGE_STYLES.content,
  
  filtersSection: {
    marginBottom: LAYOUT.spacing.lg
  },
  
  listingsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: LAYOUT.spacing.xl,
    marginTop: LAYOUT.spacing.lg
  },
  
  listingContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.md
  },
  
  actionsContainer: {
    display: 'flex',
    gap: LAYOUT.spacing.md,
    justifyContent: 'center'
  },
  
  editButton: {
    ...BUTTON_STYLES.primary,
    padding: '8px 20px',
    fontSize: '14px'
  },
  
  deleteButton: {
    ...BUTTON_STYLES.secondary,
    padding: '8px 20px',
    fontSize: '14px'
  },
  
  emptyState: {
    textAlign: 'center',
    padding: LAYOUT.spacing.xxxl,
    color: COLORS.text.secondary,
    fontSize: '18px'
  },
  
  loadingContainer: LOADING_STYLES.container,
  loadingSpinner: LOADING_STYLES.spinner,
  loadingText: LOADING_STYLES.text
};