// Signup/styles.js
// Centralized styles for Signup page components using design system

import { COLORS, LAYOUT, TYPOGRAPHY, BUTTON_STYLES, PAGE_STYLES } from '../../constants';

export const styles = {
  // Container styles
  container: {
    ...PAGE_STYLES.container,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '80vh'
  },

  formCard: {
    ...PAGE_STYLES.content,
    maxWidth: '500px',
    textAlign: 'center',
    border: `2px solid ${COLORS.primary}`,
    borderRadius: LAYOUT.borderRadius.lg,
    padding: LAYOUT.spacing.xxxl
  },

  title: {
    ...TYPOGRAPHY.heading1,
    color: COLORS.primary,
    marginBottom: LAYOUT.spacing.xl
  },

  // Form styles
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: LAYOUT.spacing.lg,
    alignItems: 'center'
  },

  nameInputsContainer: {
    display: 'flex',
    gap: LAYOUT.spacing.md,
    width: '100%',
    maxWidth: '400px'
  },

  nameInput: {
    flex: 1,
    padding: LAYOUT.spacing.md,
    border: `2px solid ${COLORS.grayMedium}`,
    borderRadius: LAYOUT.borderRadius.md,
    fontSize: TYPOGRAPHY.body.fontSize,
    fontFamily: TYPOGRAPHY.body.fontFamily,
    '&:focus': {
      outline: 'none',
      borderColor: COLORS.primary
    }
  },

  input: {
    width: '100%',
    maxWidth: '400px',
    padding: LAYOUT.spacing.md,
    border: `2px solid ${COLORS.grayMedium}`,
    borderRadius: LAYOUT.borderRadius.md,
    fontSize: TYPOGRAPHY.body.fontSize,
    fontFamily: TYPOGRAPHY.body.fontFamily,
    '&:focus': {
      outline: 'none',
      borderColor: COLORS.primary
    }
  },

  submitButton: {
    ...BUTTON_STYLES.primary,
    width: '100%',
    maxWidth: '400px',
    marginTop: LAYOUT.spacing.lg
  },

  loginLink: {
    ...TYPOGRAPHY.body,
    color: COLORS.primary,
    cursor: 'pointer',
    textDecoration: 'underline',
    marginTop: LAYOUT.spacing.lg,
    '&:hover': {
      color: COLORS.secondary
    }
  },

  // Validation message styles
  validationMessage: {
    ...TYPOGRAPHY.caption,
    color: COLORS.error,
    marginTop: LAYOUT.spacing.sm,
    textAlign: 'left',
    maxWidth: '400px'
  },

  successMessage: {
    ...TYPOGRAPHY.body,
    color: COLORS.success,
    backgroundColor: `${COLORS.success}15`,
    padding: LAYOUT.spacing.md,
    borderRadius: LAYOUT.borderRadius.md,
    marginTop: LAYOUT.spacing.lg,
    maxWidth: '400px'
  }
};