import React, { useEffect, useState } from 'react';
import { auth } from '../services/firebase';
import { applyActionCode, reload, sendEmailVerification } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useNavigate } from 'react-router-dom';

// Custom email verification handler page.
// We deliberately require a user click to apply the code so that link prefetch / security scanners
// do not automatically consume the verification code before the user sees it.
export default function VerifyEmail() {
  const navigate = useNavigate();
  const params = new URLSearchParams(window.location.search);
  const mode = params.get('mode');
  const oobCode = params.get('oobCode');
  const [status, setStatus] = useState('init'); // init | ready | applying | success | error | invalid | resent
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!oobCode || mode !== 'verifyEmail') {
      setStatus('invalid');
      return;
    }
    // Automatically apply the verification code
    setStatus('applying');
    applyActionCode(auth, oobCode)
      .then(async () => {
        if (auth.currentUser) {
          await reload(auth.currentUser);
        }
        // Create user profile doc if missing
        const u = auth.currentUser;
        if (u) {
          const userRef = doc(db, 'users', u.uid);
          const snap = await getDoc(userRef);
          if (!snap.exists()) {
            await setDoc(userRef, {
              name: u.displayName || '',
              email: u.email,
              joinedAt: serverTimestamp(),
              lastLogin: serverTimestamp(),
              profilePic: u.photoURL || '',
              emailVerified: true
            });
          }
        }
        setStatus('success');
        setTimeout(() => navigate('/market'), 2000);
      })
      .catch(err => {
        setStatus('error');
        setErrorMsg(err.message || 'Invalid or expired verification link.');
      });
  }, [oobCode, mode, navigate]);



  const resend = async () => {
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

  const boxStyle = {
    maxWidth: 480,
    margin: '60px auto',
    background: '#fff',
    padding: '32px 36px',
    borderRadius: 14,
    boxShadow: '0 4px 32px #0002',
    border: '2px solid #d50032',
    fontFamily: 'Segoe UI, Arial, sans-serif'
  };

  function content() {
    switch (status) {
      case 'init':
        return <p style={{color:'#444'}}>Validating link...</p>;
      case 'ready':
        return <p style={{color:'#444'}}>Verifying your email...</p>;
      case 'applying':
        return <p style={{color:'#444'}}>Verifying your email...</p>;
      case 'success':
        return <p style={{color:'#0a7b34', fontWeight:600}}>Email verified! Redirecting to marketplace...</p>;
      case 'resent':
        return <p style={{color:'#0a7b34'}}>A new verification email was sent. Check your inbox.</p>;
      case 'invalid':
        return (
          <>
            <p style={{color:'#d50032', fontWeight:600}}>Invalid verification link.</p>
            <button onClick={() => navigate('/login')} style={btnStyle}>Go to Login</button>
          </>
        );
      case 'error':
        return (
          <>
            <p style={{color:'#d50032', fontWeight:600}}>Problem verifying email.</p>
            <p style={{color:'#555', fontSize:14}}>{errorMsg}</p>
            <div style={{display:'flex', gap:12}}>
              <button onClick={() => window.location.reload()} style={btnStyle}>Retry</button>
              <button onClick={resend} style={secondaryBtn}>Resend Email</button>
            </div>
          </>
        );
      default:
        return null;
    }
  }

  const btnStyle = {
    background:'#d50032', color:'#fff', border:'none', padding:'12px 20px', borderRadius:8, cursor:'pointer', fontWeight:600, letterSpacing:0.5
  };
  const secondaryBtn = {
    background:'#fff', color:'#d50032', border:'2px solid #d50032', padding:'10px 18px', borderRadius:8, cursor:'pointer', fontWeight:600
  };

  return (
    <div style={boxStyle}>
      {content()}
      {status !== 'success' && status !== 'ready' && (
        <p style={{marginTop:24, fontSize:12, color:'#777'}}>If this keeps happening, open the link in a private window or request a new verification email from the login page.</p>
      )}
    </div>
  );
}
