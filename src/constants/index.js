// Shared constants for RedBird Market

// ISU Colors
export const COLORS = {
  primary: '#990000', // ISU Red used in original navbar
  ISU_RED: '#CE1126',
  ISU_DARK_RED: '#a00f20',
  TEXT_PRIMARY: '#1f2937',
  TEXT_SECONDARY: '#6b7280',
  TEXT_MUTED: '#9ca3af',
  BORDER_LIGHT: '#e5e7eb',
  SUCCESS: '#4caf50',
  WARNING: '#ff9800',
  ERROR: '#f44336',
};

// Button styles
export const BUTTON_STYLES = {
  primary: {
    background: `linear-gradient(135deg, ${COLORS.ISU_RED}, ${COLORS.ISU_DARK_RED})`,
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  secondary: {
    background: 'transparent',
    color: COLORS.ISU_RED,
    border: `2px solid ${COLORS.ISU_RED}`,
    borderRadius: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
};

// Common animations
export const ANIMATIONS = {
  spin: 'spin 1s linear infinite',
  bounce: 'gentle-bounce 2s ease-in-out infinite',
  fadeIn: 'fadeIn 0.3s ease-in',
};

// Loading component styles
export const LOADING_STYLES = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '400px',
    color: COLORS.TEXT_SECONDARY,
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: `3px solid ${COLORS.BORDER_LIGHT}`,
    borderTop: `3px solid ${COLORS.ISU_RED}`,
    borderRadius: '50%',
    animation: ANIMATIONS.spin,
    marginBottom: '20px',
  },
};

// Platform configuration
export const PLATFORM = {
  FEE_PERCENTAGE: 0.05, // 5%
  NAME: 'RedBird Market',
  EMAIL_DOMAIN: '@ilstu.edu',
};