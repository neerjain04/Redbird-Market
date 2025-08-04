import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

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

export { auth };
