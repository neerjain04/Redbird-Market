// styles.js
// Shared styles for DebugFirebase components

import { COLORS } from '../../constants';

export const styles = {
  container: {
    maxWidth: 720,
    margin: '40px auto',
    fontFamily: 'Segoe UI, Arial',
    padding: '0 20px'
  },

  title: {
    color: COLORS.primary,
    marginBottom: '20px'
  },

  buttonGroup: {
    display: 'flex',
    gap: '12px',
    marginBottom: '20px',
    flexWrap: 'wrap'
  },

  button: {
    padding: '8px 16px',
    fontSize: '14px',
    backgroundColor: COLORS.secondary,
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500'
  },

  buttonHover: {
    backgroundColor: COLORS.secondaryDark || '#1a7314'
  },

  errorMessage: {
    color: COLORS.primary,
    fontWeight: 600,
    padding: '12px',
    backgroundColor: '#fff5f5',
    border: `1px solid ${COLORS.primary}`,
    borderRadius: '6px',
    marginBottom: '16px'
  },

  codeBlock: {
    background: '#111',
    color: '#0f0',
    padding: 16,
    borderRadius: 8,
    overflowX: 'auto',
    fontFamily: 'Monaco, Consolas, monospace',
    fontSize: '12px',
    whiteSpace: 'pre'
  },

  sectionTitle: {
    color: COLORS.primaryDark,
    marginTop: '24px',
    marginBottom: '8px'
  },

  testResult: {
    marginBottom: '8px',
    fontSize: '14px'
  },

  listingsBlock: {
    background: '#222',
    color: '#fff',
    padding: 16,
    borderRadius: 8,
    overflowX: 'auto',
    fontFamily: 'Monaco, Consolas, monospace',
    fontSize: '12px',
    whiteSpace: 'pre'
  },

  testStatus: {
    marginTop: 12,
    fontSize: 14,
    color: '#333',
    padding: '8px',
    backgroundColor: '#f8f9fa',
    borderRadius: '4px'
  },

  errorDetail: {
    background: '#330',
    color: '#fdb',
    padding: 12,
    borderRadius: 6,
    marginTop: 12,
    fontFamily: 'Monaco, Consolas, monospace',
    fontSize: '11px',
    whiteSpace: 'pre'
  },

  helpText: {
    fontSize: 12,
    color: '#888',
    marginTop: '16px',
    padding: '8px',
    backgroundColor: '#f8f9fa',
    borderRadius: '4px'
  },

  disclaimer: {
    fontSize: 12,
    color: '#666',
    marginTop: '16px',
    fontStyle: 'italic'
  }
};