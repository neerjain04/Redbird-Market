// styles.js
// Shared styles for Login components

import { COLORS } from '../../constants';

export const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px"
  },

  title: {
    marginBottom: "30px",
    color: COLORS.primaryDark,
    fontWeight: 600
  },

  input: {
    width: "300px",
    padding: "12px",
    fontSize: "16px",
    border: `2px solid ${COLORS.primary}`,
    borderRadius: "6px",
    marginBottom: "15px",
    outline: "none",
    transition: "border-color 0.3s ease"
  },

  inputFocus: {
    borderColor: COLORS.primaryDark
  },

  loginButton: {
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: 600,
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
    minWidth: '120px'
  },

  loginButtonEnabled: {
    backgroundColor: COLORS.primary,
    color: 'white'
  },

  loginButtonDisabled: {
    backgroundColor: '#ccc',
    color: '#666',
    cursor: 'not-allowed'
  },

  errorContainer: {
    marginTop: 20,
    color: COLORS.primary,
    fontWeight: 500,
    maxWidth: 420,
    marginInline: 'auto',
    padding: '12px',
    backgroundColor: '#fff5f5',
    border: `1px solid ${COLORS.primary}`,
    borderRadius: '6px'
  },

  offlineIndicator: {
    fontSize: 12,
    marginTop: 8,
    color: '#666',
    fontStyle: 'italic'
  },

  unverifiedSection: {
    marginTop: "20px",
    padding: "16px",
    backgroundColor: "#fff9e6",
    border: "1px solid #ffcc00",
    borderRadius: "6px",
    maxWidth: "400px",
    marginInline: "auto"
  },

  unverifiedTitle: {
    color: COLORS.primary,
    fontWeight: 600,
    marginBottom: "8px"
  },

  unverifiedHint: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "12px"
  },

  resendButton: {
    padding: "8px 16px",
    fontSize: "14px",
    backgroundColor: COLORS.secondary,
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  },

  resendButtonDisabled: {
    backgroundColor: "#ccc",
    cursor: "not-allowed"
  },

  signupPrompt: {
    marginTop: "30px",
    fontSize: "16px"
  },

  signupLink: {
    color: COLORS.secondary,
    cursor: "pointer",
    textDecoration: "underline",
    fontWeight: 500
  }
};