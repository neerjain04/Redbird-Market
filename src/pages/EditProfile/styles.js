import { COLORS, LAYOUT, BUTTON_STYLES } from '../../constants';

export const styles = {
  // Main layout
  outerContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '80vh',
    background: COLORS.background
  },

  container: {
    width: 520,
    maxWidth: '96vw',
    background: COLORS.white,
    borderRadius: LAYOUT.borderRadius.lg,
    boxShadow: `0 4px 32px ${COLORS.primary}1a`,
    padding: `${LAYOUT.spacing.xxxl}px ${LAYOUT.spacing.xxl}px ${LAYOUT.spacing.xl}px ${LAYOUT.spacing.xxl}px`,
    border: `2px solid ${COLORS.primary}`
  },

  // Header
  title: {
    textAlign: 'center',
    marginBottom: LAYOUT.spacing.lg,
    color: COLORS.primary,
    fontWeight: 700,
    fontSize: 28,
    letterSpacing: 1
  },

  // Form elements
  label: {
    display: 'block',
    marginBottom: LAYOUT.spacing.xs,
    color: COLORS.primary,
    fontWeight: 500,
    fontSize: 15
  },

  input: {
    width: '100%',
    padding: '12px',
    margin: `${LAYOUT.spacing.sm}px 0`,
    borderRadius: LAYOUT.borderRadius.md,
    border: `1.5px solid ${COLORS.primary}`,
    fontSize: 16,
    outlineColor: COLORS.primary,
    boxSizing: 'border-box'
  },

  fileInput: {
    marginBottom: LAYOUT.spacing.sm,
    fontSize: 15
  },

  photoLabelSpacing: {
    marginTop: LAYOUT.spacing.sm
  },

  // Photo preview
  previewContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: LAYOUT.spacing.sm
  },

  previewImage: {
    width: 90,
    height: 90,
    objectFit: 'cover',
    borderRadius: LAYOUT.borderRadius.md,
    border: `2px solid ${COLORS.primary}`,
    background: COLORS.white
  },

  // Actions
  actionsContainer: {
    marginTop: LAYOUT.spacing.lg,
    display: 'flex',
    justifyContent: 'center',
    gap: LAYOUT.spacing.md
  },

  cancelButton: {
    ...BUTTON_STYLES.secondary,
    padding: '12px 28px',
    fontWeight: 700,
    fontSize: 17
  },

  saveButton: {
    ...BUTTON_STYLES.primary,
    padding: '12px 28px',
    fontWeight: 700,
    fontSize: 17,
    letterSpacing: 1
  },

  saveButtonDisabled: {
    ...BUTTON_STYLES.primary,
    padding: '12px 28px',
    fontWeight: 700,
    fontSize: 17,
    letterSpacing: 1,
    cursor: 'not-allowed',
    opacity: 0.6
  }
};