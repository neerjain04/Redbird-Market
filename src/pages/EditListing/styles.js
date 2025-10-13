// styles.js
// Shared styles for EditListing components

import { COLORS } from '../../constants';

export const styles = {
  container: {
    maxWidth: "540px",
    margin: "50px auto",
    padding: "32px 28px 24px 28px",
    borderRadius: "16px",
    background: "#fff",
    fontFamily: 'Segoe UI, Arial, sans-serif',
  },

  heading: {
    textAlign: "center",
    marginBottom: 24,
    color: "#000000ff",
    fontWeight: 700,
    fontSize: 28,
    letterSpacing: 1
  },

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
    boxSizing: "border-box"
  },

  submitButton: {
    width: "100%",
    padding: "14px",
    marginTop: "18px",
    borderRadius: 8,
    border: "none",
    background: COLORS.primary,
    color: "#fff",
    fontWeight: 700,
    fontSize: 18,
    cursor: "pointer",
    letterSpacing: 1
  },

  submitButtonDisabled: {
    cursor: "not-allowed",
    opacity: 0.7
  },

  loadingContainer: {
    textAlign: "center",
    padding: "50px"
  },

  imageUploadContainer: {
    margin: "18px 0",
    padding: "16px",
    border: `1.5px dashed ${COLORS.primary}`,
    borderRadius: 8,
    background: "#f9f6f7"
  },

  imageUploadLabel: {
    display: "block",
    marginBottom: 8,
    color: COLORS.primary,
    fontWeight: 500,
    fontSize: 15
  },

  imageUploadInput: {
    marginBottom: 10,
    fontSize: 15
  },

  imageUploadHint: {
    fontSize: 14,
    color: COLORS.primary,
    marginBottom: 8
  },

  imagePreviewContainer: {
    display: "flex",
    gap: 10,
    marginTop: 10,
    overflowX: "auto",
    justifyContent: "center"
  },

  imagePreviewItem: {
    position: "relative"
  },

  imagePreview: {
    width: 70,
    height: 70,
    objectFit: "cover",
    borderRadius: 6,
    border: `2px solid ${COLORS.primary}`,
    background: "#fff"
  },

  removeImageButton: {
    position: "absolute",
    top: 4,
    right: 4,
    background: "#fff",
    border: "none",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: 16,
    padding: 2,
    color: COLORS.primary,
    fontWeight: 700
  }
};