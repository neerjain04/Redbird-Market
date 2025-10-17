// useLogin.js
// Custom hook for managing Login state and authentication logic

import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signOut, sendEmailVerification } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../services/firebase';

// Helper function for retrying Firestore operations
async function safeGetDoc(ref, retries = 2) {
  for (let i = 0; i <= retries; i++) {
    try {
      return await getDoc(ref);
    } catch (e) {
      const transient = (e.code === 'unavailable') || (e.message || '').includes('offline');
      if (!transient || i === retries) throw e;
      await new Promise(r => setTimeout(r, 400 * (i + 1)));
    }
  }
}

const useLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [unverifiedUser, setUnverifiedUser] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [cooldown, setCooldown] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);
  const lastErrorRef = useRef(0);
  const navigate = useNavigate();

  // Validate ISU email
  const validateEmail = (email) => {
    if (!email.endsWith('@ilstu.edu')) {
      setErrorMsg('Only ISU emails are allowed.');
      return false;
    }
    return true;
  };

  // Handle user profile creation/update
  const handleUserProfile = async (user) => {
    const userRef = doc(db, 'users', user.uid);
    let userSnap = null;

    if (navigator.onLine !== false) {
      try {
        userSnap = await safeGetDoc(userRef);
      } catch (e) {
        // Profile fetch failed, continue without profile doc
      }
    }

    if (!userSnap || !userSnap.exists()) {
      const userData = {
        name: user.displayName || user.email.split('@')[0],
        email: user.email,
        joinedAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
        profilePic: user.photoURL || ''
      };
      await setDoc(userRef, userData);
    } else {
      await updateDoc(userRef, {
        lastLogin: serverTimestamp()
      });
    }
  };

  // Format error messages
  const formatErrorMessage = (error) => {
    const code = error?.code || '';
    let msg = error?.message || 'Login failed.';

    // Detect Brave browser
    const isBrave = navigator.brave && typeof navigator.brave.isBrave === 'function';
    
    if (msg.includes('client is offline') || code === 'unavailable' || code === 'auth/network-request-failed') {
      if (isBrave) {
        return 'Unable to connect to authentication service. Please disable Brave Shields for this site (click the lion icon in the address bar) or use a different browser.';
      }
      return 'Network issue reaching the database. Check your connection, disable aggressive ad/privacy blocking, or try again.';
    } else if (code === 'permission-denied') {
      return 'Permission denied while fetching profile. Try logging out and back in.';
    } else if (code === 'auth/wrong-password') {
      return 'Incorrect password. Please try again.';
    } else if (code === 'auth/user-not-found') {
      return 'No account found with this email. Please sign up first.';
    } else if (code === 'auth/invalid-email') {
      return 'Invalid email format.';
    } else if (code === 'auth/too-many-requests') {
      return 'Too many failed attempts. Please try again later.';
    } else if (code === 'auth/popup-blocked' || code === 'auth/popup-closed-by-user') {
      if (isBrave) {
        return 'Authentication popup was blocked. Please disable Brave Shields for this site or allow popups.';
      }
      return 'Authentication popup was blocked. Please allow popups for this site.';
    } else if (code === 'auth/unauthorized-domain') {
      return 'This domain is not authorized. Please contact support.';
    }

    // Generic message with Brave hint if applicable
    if (isBrave && (msg.includes('Failed') || msg.includes('blocked') || msg.includes('third-party'))) {
      return msg + ' (Try disabling Brave Shields for this site)';
    }

    return msg;
  };

  // Handle login process
  const handleLogin = async () => {
    if (loggingIn) return; // Prevent double submission

    try {
      setLoggingIn(true);
      setErrorMsg('');

      if (!validateEmail(email)) {
        return;
      }

      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Check email verification
      if (!user.emailVerified) {
        setUnverifiedUser(user);
        setErrorMsg('Please verify your email before logging in.');
        await signOut(auth);
        navigate('/login');
        return;
      }

      // Handle user profile
      await handleUserProfile(user);

      // Fallback navigation if route guards don't redirect
      setTimeout(() => {
        if (window.location.pathname === '/login') {
          navigate('/market');
        }
      }, 2000);

    } catch (error) {
      const now = Date.now();
      const formattedMessage = formatErrorMessage(error);

      // Prevent error message spam
      if (now - lastErrorRef.current > 3000) {
        setErrorMsg(formattedMessage);
        lastErrorRef.current = now;
      }
    } finally {
      setLoggingIn(false);
    }
  };

  // Resend email verification
  const resendVerification = async () => {
    if (!unverifiedUser || cooldown) return;

    try {
      await sendEmailVerification(unverifiedUser);
      alert('Verification email sent! Please check your inbox.');
      setCooldown(true);
      setTimeout(() => setCooldown(false), 60000);
    } catch (error) {
      alert(error.message);
    }
  };

  // Navigate to signup
  const navigateToSignup = () => {
    navigate('/signup');
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    unverifiedUser,
    errorMsg,
    cooldown,
    loggingIn,
    handleLogin,
    resendVerification,
    navigateToSignup
  };
};

export default useLogin;