/**
 * Environment Configuration and Feature Flags
 * Centralizes environment detection and feature flags for safe development/production separation
 */

// Environment Detection - Order matters for accuracy
const detectEnvironment = () => {
  // 1. Firebase Functions environment (has FIREBASE_CONFIG)
  if (typeof process !== 'undefined' && process.env.FIREBASE_CONFIG) {
    return 'firebase-functions';
  }
  
  // 2. React emulator mode (REACT_APP_USE_EMULATORS=true) - CHECK FIRST!
  if (typeof process !== 'undefined' && process.env.REACT_APP_USE_EMULATORS === 'true') {
    return 'emulator';
  }
  
  // 3. React development server (NODE_ENV=development) - but not emulator mode
  if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
    return 'development';
  }
  
  // 4. Browser production build
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    return 'local-production';
  }
  
  // 5. Default to production
  return 'production';
};

export const ENVIRONMENT = detectEnvironment();

// Debug environment detection (always show for debugging)
console.log('🔧 CRITICAL DEBUGGING - Environment Detection:', {
  ENVIRONMENT,
  'typeof process': typeof process,
  'process.env.NODE_ENV': typeof process !== 'undefined' ? process.env.NODE_ENV : 'N/A',
  'process.env.REACT_APP_USE_EMULATORS': typeof process !== 'undefined' ? process.env.REACT_APP_USE_EMULATORS : 'N/A',
  'process.env.FIREBASE_CONFIG': typeof process !== 'undefined' ? !!process.env.FIREBASE_CONFIG : 'N/A',
  'window.location.hostname': typeof window !== 'undefined' ? window.location?.hostname : 'N/A',
  'All process.env keys': typeof process !== 'undefined' ? Object.keys(process.env).filter(k => k.startsWith('REACT_APP_')) : 'N/A'
});

// CRITICAL FIX: Force emulator mode for development
// Since environment variable isn't being detected, force it for localhost development
const IS_LOCALHOST = typeof window !== 'undefined' && window.location.hostname === 'localhost';
const FORCE_EMULATOR_MODE = IS_LOCALHOST || (typeof process !== 'undefined' && process.env.REACT_APP_USE_EMULATORS === 'true');

console.log('🔧 CRITICAL: IS_LOCALHOST =', IS_LOCALHOST);
console.log('🔧 CRITICAL: FORCE_EMULATOR_MODE =', FORCE_EMULATOR_MODE);

// Feature Flags - Safe defaults that don't break production
export const FEATURES = {
  // Authentication & Security - Use direct check as fallback
  SKIP_EMAIL_VERIFICATION: ENVIRONMENT === 'emulator' || ENVIRONMENT === 'development' || FORCE_EMULATOR_MODE,
  MOCK_STRIPE_INTEGRATION: ENVIRONMENT === 'emulator' || ENVIRONMENT === 'development' || FORCE_EMULATOR_MODE,
  RELAXED_FIRESTORE_RULES: ENVIRONMENT === 'emulator' || FORCE_EMULATOR_MODE,
  
  // Development Tools
  ENABLE_DEBUG_LOGS: ENVIRONMENT === 'development' || ENVIRONMENT === 'emulator' || FORCE_EMULATOR_MODE,
  ENABLE_CONSOLE_HELPERS: ENVIRONMENT === 'development' || FORCE_EMULATOR_MODE,
  SHOW_DEBUG_INFO: ENVIRONMENT === 'development' || FORCE_EMULATOR_MODE,
  
  // Firebase - CRITICAL: Use direct check as fallback
  USE_FIREBASE_EMULATORS: ENVIRONMENT === 'emulator' || FORCE_EMULATOR_MODE,
  USE_PRODUCTION_FIREBASE: (ENVIRONMENT === 'production' || ENVIRONMENT === 'firebase-functions') && !FORCE_EMULATOR_MODE,
  
  // UI/UX
  SHOW_ENVIRONMENT_BANNER: ENVIRONMENT !== 'production',
  ENABLE_PERFORMANCE_MONITORING: ENVIRONMENT === 'production',
};

// Safe Console Logging - Only logs in development
export const devLog = {
  info: (...args) => {
    if (FEATURES.ENABLE_DEBUG_LOGS) {
      console.log('🔵', ...args);
    }
  },
  warn: (...args) => {
    if (FEATURES.ENABLE_DEBUG_LOGS) {
      console.warn('🟡', ...args);
    }
  },
  error: (...args) => {
    if (FEATURES.ENABLE_DEBUG_LOGS) {
      console.error('🔴', ...args);
    }
  },
  success: (...args) => {
    if (FEATURES.ENABLE_DEBUG_LOGS) {
      console.log('✅', ...args);
    }
  }
};

// Environment Info for Debugging
export const getEnvironmentInfo = () => ({
  environment: ENVIRONMENT,
  features: FEATURES,
  userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'N/A',
  hostname: typeof window !== 'undefined' ? window.location.hostname : 'N/A',
  nodeEnv: typeof process !== 'undefined' ? process.env.NODE_ENV : 'N/A',
  useEmulators: typeof process !== 'undefined' ? process.env.REACT_APP_USE_EMULATORS : 'N/A',
});

// Make environment info available in development console
if (FEATURES.ENABLE_CONSOLE_HELPERS && typeof window !== 'undefined') {
  window.envInfo = getEnvironmentInfo;
  window.features = FEATURES;
}