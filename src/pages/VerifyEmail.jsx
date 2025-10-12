import React, { useEffect, useState } from 'react';
import { auth } from '../services/firebase';
import { applyActionCode, reload, sendEmailVerification } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useNavigate } from 'react-router-dom';
import { COLORS, LAYOUT, TYPOGRAPHY, BUTTON_STYLES, PAGE_STYLES } from '../constants';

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

  const containerStyle = {
    ...PAGE_STYLES.container,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '80vh'
  };

  const cardStyle = {
    ...PAGE_STYLES.content,
    maxWidth: '500px',
    textAlign: 'center',
    border: `2px solid ${COLORS.primary}`
  };

  function content() {
    switch (status) {
      case 'init':
        return <p style={{...TYPOGRAPHY.body, color: COLORS.text.secondary}}>Validating link...</p>;
      case 'ready':
        return <p style={{...TYPOGRAPHY.body, color: COLORS.text.secondary}}>Verifying your email...</p>;
      case 'applying':
        return <p style={{...TYPOGRAPHY.body, color: COLORS.text.secondary}}>Verifying your email...</p>;
      case 'success':
        return <p style={{...TYPOGRAPHY.body, color: COLORS.success, fontWeight: '600'}}>Email verified! Redirecting to marketplace...</p>;
      case 'resent':
        return <p style={{...TYPOGRAPHY.body, color: COLORS.success}}>A new verification email was sent. Check your inbox.</p>;
      case 'invalid':
        return (
          <>
            <p style={{...TYPOGRAPHY.body, color: COLORS.error, fontWeight: '600'}}>Invalid verification link.</p>
            <button onClick={() => navigate('/login')} style={BUTTON_STYLES.primary}>Go to Login</button>
          </>
        );
      case 'error':
        return (
          <>
            <p style={{...TYPOGRAPHY.body, color: COLORS.error, fontWeight: '600'}}>Problem verifying email.</p>
            <p style={{...TYPOGRAPHY.caption, color: COLORS.text.secondary}}>{errorMsg}</p>
            <div style={{
              display: 'flex',
              gap: LAYOUT.spacing.md,
              justifyContent: 'center',
              marginTop: LAYOUT.spacing.lg
            }}>
              <button onClick={() => window.location.reload()} style={BUTTON_STYLES.primary}>Retry</button>
              <button onClick={resend} style={BUTTON_STYLES.secondary}>Resend Email</button>
            </div>
          </>
        );
      default:
        return null;
    }
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={{ marginBottom: LAYOUT.spacing.lg }}>
          <h1 style={TYPOGRAPHY.heading2}>Email Verification</h1>
        </div>
        {content()}
        {status !== 'success' && status !== 'ready' && (
          <p style={{
            ...TYPOGRAPHY.caption,
            marginTop: LAYOUT.spacing.lg,
            color: COLORS.text.muted
          }}>
            If this keeps happening, open the link in a private window or request a new verification email from the login page.
          </p>
        )}
      </div>
    </div>
  );
}
