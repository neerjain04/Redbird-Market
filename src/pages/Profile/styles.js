import { COLORS, LAYOUT, TYPOGRAPHY, BUTTON_STYLES, PAGE_STYLES, LOADING_STYLES } from '../../constants';

export const styles = {
  // Main layout
  container: PAGE_STYLES.container,
  
  // Profile layout
  profileContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '60vh'
  },

  profileCard: {
    ...PAGE_STYLES.content,
    maxWidth: '500px',
    textAlign: 'center',
    padding: LAYOUT.spacing.xxxl
  },

  profileContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: LAYOUT.spacing.lg
  },

  // Profile image
  profileImage: {
    width: '120px',
    height: '120px',
    borderRadius: LAYOUT.borderRadius.full,
    objectFit: 'cover',
    border: `3px solid ${COLORS.primary}`,
    backgroundColor: COLORS.grayLight
  },

  // Profile info
  profileInfo: {
    textAlign: 'center'
  },

  profileName: {
    ...TYPOGRAPHY.heading2,
    color: COLORS.primary,
    marginBottom: LAYOUT.spacing.sm
  },

  profileEmail: {
    ...TYPOGRAPHY.body,
    color: COLORS.text.secondary,
    marginBottom: 0
  },

  memberSince: {
    ...TYPOGRAPHY.caption,
    color: COLORS.text.muted,
    marginTop: LAYOUT.spacing.sm,
    display: 'block'
  },

  // Edit button
  editButton: {
    ...BUTTON_STYLES.primary,
    marginTop: LAYOUT.spacing.lg,
    padding: '12px 32px',
    fontSize: '16px'
  },

  // Loading styles
  loadingContainer: LOADING_STYLES.container,
  loadingSpinner: LOADING_STYLES.spinner,
  loadingText: LOADING_STYLES.text
};