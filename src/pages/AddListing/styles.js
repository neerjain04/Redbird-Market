// src/pages/AddListing/styles.js
import { COLORS } from '../../constants';

export const addListingStyles = {
  // Main container
  container: {
    maxWidth: "540px",
    margin: "50px auto",
    padding: "32px 28px 24px 28px",
    borderRadius: "16px",
    background: "#fff",
    fontFamily: 'Segoe UI, Arial, sans-serif',
  },

  title: {
    textAlign: "center",
    marginBottom: 24,
    color: "#000000ff",
    fontWeight: 700,
    fontSize: 28,
    letterSpacing: 1
  },

  // Form styles
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },

  // Input styles
  input: {
    width: "100%",
    maxWidth: "100%",
    padding: "12px",
    margin: "12px 0",
    borderRadius: 8,
    border: `1.5px solid ${COLORS.primary}`,
    fontSize: 16,
    outlineColor: COLORS.primary,
    boxSizing: "border-box"
  },

  textarea: {
    width: "100%",
    maxWidth: "100%",
    padding: "12px",
    margin: "12px 0",
    resize: "vertical",
    borderRadius: 8,
    border: `1.5px solid ${COLORS.primary}`,
    fontSize: 16,
    outlineColor: COLORS.primary,
    boxSizing: "border-box",
    minHeight: "100px"
  },

  // File upload styles
  fileUploadArea: {
    margin: "18px 0",
    padding: "16px",
    border: `1.5px dashed ${COLORS.primary}`,
    borderRadius: 8,
    background: "#f9f6f7"
  },

  fileUploadLabel: {
    display: "block",
    marginBottom: 8,
    color: COLORS.primary,
    fontWeight: 500,
    fontSize: 15
  },

  fileInput: {
    marginBottom: 10,
    fontSize: 15
  },

  fileUploadText: {
    fontSize: 14,
    color: COLORS.primary,
    marginBottom: 8
  },

  // Preview styles
  previewContainer: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginTop: "10px"
  },

  previewItem: {
    position: "relative",
    width: "80px",
    height: "80px"
  },

  previewImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "8px",
    border: `2px solid ${COLORS.primary}`
  },

  removeButton: {
    position: "absolute",
    top: "-8px",
    right: "-8px",
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    background: COLORS.primary,
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  // Submit button
  submitButton: {
    width: "100%",
    maxWidth: "100%",
    padding: "14px",
    margin: "20px 0 0 0",
    border: "none",
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    color: "white",
    fontSize: 16,
    fontWeight: 600,
    cursor: "pointer",
    transition: "background-color 0.3s ease"
  },

  submitButtonHover: {
    backgroundColor: COLORS.primaryDark
  },

  submitButtonDisabled: {
    backgroundColor: COLORS.gray,
    cursor: "not-allowed"
  },

  // Error message
  errorMessage: {
    color: COLORS.primary,
    fontSize: 14,
    marginBottom: 10,
    padding: "8px 12px",
    backgroundColor: "#ffebee",
    borderRadius: 4,
    border: `1px solid ${COLORS.primary}`
  },

  // Loading state override
  loadingContainer: {
    maxWidth: '540px',
    margin: '50px auto',
    padding: '20px'
  }
};