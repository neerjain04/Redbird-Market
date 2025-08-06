import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { 
  getFirestore, 
  connectFirestoreEmulator, 
  enableIndexedDbPersistence 
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBsQTqxfJD1FsPFOdO86GZcJ1zfiXepaTE",
  authDomain: "redbird-market.firebaseapp.com",
  projectId: "redbird-market",
  storageBucket: "redbird-market.firebasestorage.app",
  messagingSenderId: "280263526697",
  appId: "1:280263526697:web:4e183862bc0db914900f38"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ✅ Only connect to emulator when running locally
if (window.location.hostname === "localhost") {
  console.log("🔄 Connecting to Firebase Emulators...");
  connectAuthEmulator(auth, "http://127.0.0.1:9099");
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
}

// Enable offline persistence for reliability
enableIndexedDbPersistence(db).catch((err) => {
  if (err.code === "failed-precondition") {
    console.warn("Persistence failed: Multiple tabs open.");
  } else if (err.code === "unimplemented") {
    console.warn("Persistence is not available in this browser.");
  }
});

export { auth, db };
