// Production Firebase Configuration
// This file contains the production Firebase configuration
// Never modify this without careful consideration

import { initializeApp, getApps } from 'firebase/app';
import { getAuth, connectAuthEmulator, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getStorage, connectStorageEmulator } from 'firebase/storage';
import { getFunctions, connectFunctionsEmulator } from 'firebase/functions';
import { devLog, FEATURES } from '../utils/environment';

// Firebase configuration - production values
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase app (singleton pattern)
let app;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
  devLog.info('Firebase app initialized');
} else {
  app = getApps()[0];
  devLog.info('Using existing Firebase app');
}

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const functions = getFunctions(app, 'us-central1');

// Production-safe authentication persistence
if (FEATURES.SKIP_EMAIL_VERIFICATION) {
  // Development mode: Use localStorage persistence for cross-tab auth
  setPersistence(auth, browserLocalPersistence)
    .then(() => {
      devLog.info('Auth persistence set to localStorage for development');
    })
    .catch((error) => {
      devLog.error('Failed to set auth persistence:', error);
    });
}

// Connect to emulators only in development/emulator mode
let emulatorsConnected = false;

if (FEATURES.USE_FIREBASE_EMULATORS && !emulatorsConnected) {
  try {
    // Auth emulator
    connectAuthEmulator(auth, 'http://localhost:9099');
    devLog.info('Connected to Auth emulator');
    
    // Firestore emulator
    connectFirestoreEmulator(db, 'localhost', 8080);
    devLog.info('Connected to Firestore emulator');
    
    // Storage emulator
    connectStorageEmulator(storage, 'localhost', 9199);
    devLog.info('Connected to Storage emulator');
    
    // Functions emulator
    connectFunctionsEmulator(functions, 'localhost', 5001);
    devLog.info('Connected to Functions emulator');
    
    emulatorsConnected = true;
  } catch (error) {
    devLog.error('Failed to connect to emulators:', error);
  }
}

// Environment info for debugging
if (FEATURES.ENABLE_DEBUG_LOGS) {
  devLog.info('Firebase configuration loaded:', {
    projectId: firebaseConfig.projectId,
    useEmulators: FEATURES.USE_FIREBASE_EMULATORS,
    skipEmailVerification: FEATURES.SKIP_EMAIL_VERIFICATION,
    mockStripe: FEATURES.MOCK_STRIPE_INTEGRATION
  });
}

export default app;