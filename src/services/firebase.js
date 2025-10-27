import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, setPersistence, browserSessionPersistence } from "firebase/auth";
import { initializeFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getStorage, connectStorageEmulator } from "firebase/storage";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";
import { getAnalytics, logEvent, isSupported } from "firebase/analytics";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};



const app = initializeApp(firebaseConfig);

// Initialize App Check (bot protection)
if (process.env.REACT_APP_USE_EMULATORS !== "true") {
  // Production: Use reCAPTCHA v3
  if (process.env.REACT_APP_RECAPTCHA_SITE_KEY) {
    try {
      initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(process.env.REACT_APP_RECAPTCHA_SITE_KEY),
        isTokenAutoRefreshEnabled: true
      });
      console.log('App Check initialized with reCAPTCHA v3');
    } catch (error) {
      console.warn('App Check initialization failed:', error);
    }
  } else {
    console.warn('App Check not initialized: Missing REACT_APP_RECAPTCHA_SITE_KEY');
  }
} else {
  // Development: Use debug token
  if (typeof window !== 'undefined') {
    window.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    console.log('App Check: Debug mode enabled for emulators');
  }
}

const auth = getAuth(app);
// Session persistence: sign out when browser closes
setPersistence(auth, browserSessionPersistence).catch(() => {});
// Force long-polling to mitigate networks / extensions blocking WebChannel (400 Bad Request issues)
const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
  useFetchStreams: false
});
export const storage = getStorage(app);
export const functions = getFunctions(app);

// Initialize Google Analytics (only in production, not in emulator mode)
let analytics = null;
if (process.env.REACT_APP_USE_EMULATORS !== "true") {
  isSupported().then(yes => {
    if (yes) {
      analytics = getAnalytics(app);
      console.log('Google Analytics initialized');
    }
  }).catch(() => {
    console.log('Google Analytics not supported in this environment');
  });
}

// Connect to emulator if enabled (DEVELOPMENT MODE)
if (process.env.REACT_APP_USE_EMULATORS === "true") {
  try {
    // Connect Auth emulator
    if (!auth._delegate._emulator) {
      connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
    }
    
    // Connect Firestore emulator
    if (!db._delegate._databaseId.database.includes('emulator')) {
      connectFirestoreEmulator(db, "127.0.0.1", 8080);
    }
    
    // Connect Storage emulator
    if (!storage._delegate._host.includes('127.0.0.1')) {
      connectStorageEmulator(storage, "127.0.0.1", 9199);
    }
    
    // Connect Functions emulator
    if (!functions._delegate._url.includes('127.0.0.1')) {
      connectFunctionsEmulator(functions, "127.0.0.1", 5001);
    }
  } catch (error) {
    // Silently handle emulator connection errors (likely already connected)
  }
}

export { auth, db, analytics, logEvent };
