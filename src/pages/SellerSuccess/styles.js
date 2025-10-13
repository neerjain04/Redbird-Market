// src/pages/SellerSuccess/styles.js
import { COLORS } from '../../constants';

export const sellerSuccessStyles = {
  // Main page container
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
    padding: '20px'
  },

  // Success container
  container: {
    background: 'white',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '500px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
  },

  // Status content wrapper
  statusContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px'
  },

  // Loading spinner
  loadingSpinner: {
    width: '50px',
    height: '50px',
    border: '4px solid #f3f4f6',
    borderTop: `4px solid ${COLORS.primary}`,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },

  // Typography
  title: {
    color: COLORS.text.primary,
    fontSize: '1.8rem',
    fontWeight: '700',
    margin: '0'
  },

  description: {
    color: COLORS.text.secondary,
    fontSize: '1.1rem',
    lineHeight: '1.6',
    margin: '0'
  },

  // Success animation
  successAnimation: {
    marginBottom: '10px'
  },

  successIcon: {
    fontSize: '4rem',
    animation: 'celebrate 1s ease-in-out infinite'
  },

  // Features list
  successFeatures: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    margin: '20px 0',
    padding: '20px',
    background: 'linear-gradient(135deg, #f8f9ff, #fff8f8)',
    borderRadius: '12px',
    border: '1px solid #e3f2fd'
  },

  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    color: COLORS.text.primary,
    fontWeight: '500'
  },

  featureIcon: {
    fontSize: '1.3rem',
    width: '24px',
    textAlign: 'center'
  },

  // Redirect notice
  redirectNotice: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    color: COLORS.text.secondary,
    fontSize: '0.95rem',
    marginTop: '20px',
    padding: '15px',
    background: '#f0f9ff',
    borderRadius: '10px',
    border: '1px solid #bfdbfe'
  },

  redirectIcon: {
    fontSize: '1.2rem',
    animation: 'rocket-launch 2s ease-in-out infinite'
  },

  // Error state
  errorIcon: {
    fontSize: '3rem',
    color: '#ef4444',
    marginBottom: '10px'
  },

  errorDetail: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '8px',
    padding: '12px',
    color: '#dc2626',
    fontSize: '0.9rem',
    margin: '10px 0'
  },

  // Retry button
  retryButton: {
    padding: '12px 24px',
    background: COLORS.primary,
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    ':hover': {
      background: COLORS.primaryDark,
      transform: 'translateY(-1px)'
    }
  },

  // Mobile responsive styles
  '@media (max-width: 768px)': {
    container: {
      padding: '30px 20px',
      margin: '20px'
    },
    title: {
      fontSize: '1.5rem'
    },
    description: {
      fontSize: '1rem'
    }
  }
};

// CSS-in-JS animations
export const sellerSuccessAnimations = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  @keyframes celebrate {
    0%, 100% { transform: rotate(-5deg) scale(1); }
    50% { transform: rotate(5deg) scale(1.1); }
  }

  @keyframes rocket-launch {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-3px); }
  }
`;