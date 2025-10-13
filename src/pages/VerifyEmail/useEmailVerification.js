// useEmailVerification.js
// Custom hook for managing email verification process

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../../services/firebase';
import { applyActionCode, reload, sendEmailVerification } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

const useEmailVerification = () => {
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const mode = params.get('mode');
  const oobCode = params.get('oobCode');
  
  const [status, setStatus] = useState('init'); // init | ready | applying | success | error | invalid | resent
  const [errorMsg, setErrorMsg] = useState('');

  // Create user profile document if missing
  const createUserProfile = async (user) => {
    const userRef = doc(db, 'users', user.uid);
    const snap = await getDoc(userRef);
    
    if (!snap.exists()) {
      await setDoc(userRef, {
        name: user.displayName || '',
        email: user.email,
        joinedAt: serverTimestamp(),
        lastLogin: serverTimestamp(),
        profilePic: user.photoURL || '',
        emailVerified: true
      });
    }
  };

  // Apply verification code
  useEffect(() => {
    if (!oobCode || mode !== 'verifyEmail') {
      setStatus('invalid');
      return;
    }

    const verifyEmail = async () => {
      setStatus('applying');
      
      try {
        await applyActionCode(auth, oobCode);
        
        if (auth.currentUser) {
          await reload(auth.currentUser);
          await createUserProfile(auth.currentUser);
        }
        
        setStatus('success');
        setTimeout(() => navigate('/market'), 2000);
      } catch (err) {
        setStatus('error');
        setErrorMsg(err.message || 'Invalid or expired verification link.');
      }
    };

    verifyEmail();
  }, [oobCode, mode, navigate]);

  // Resend verification email
  const resendEmail = async () => {
    if (!auth.currentUser) {
      navigate('/login');
      return;
    }

    try {
      await sendEmailVerification(auth.currentUser, {
        url: 'https://redbird-market.web.app/verify-email',
        handleCodeInApp: true
      });
      setStatus('resent');
    } catch (e) {
      setErrorMsg(e.message || 'Failed to resend.');
    }
  };

  // Retry verification
  const retryVerification = () => {
    window.location.reload();
  };

  // Navigate to login
  const goToLogin = () => {
    navigate('/login');
  };

  return {
    status,
    errorMsg,
    resendEmail,
    retryVerification,
    goToLogin
  };
};

export { useEmailVerification };
export default useEmailVerification;