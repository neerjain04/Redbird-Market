// UnverifiedEmailSection.jsx
// Component for handling unverified email state

import React from 'react';
import { styles } from './styles';

const UnverifiedEmailSection = ({ 
  unverifiedUser, 
  onResendVerification, 
  cooldown 
}) => {
  if (!unverifiedUser) return null;

  const buttonStyle = {
    ...styles.resendButton,
    ...(cooldown ? styles.resendButtonDisabled : {})
  };

  return (
    <div style={styles.unverifiedSection}>
      <p style={styles.unverifiedTitle}>Your email is not verified.</p>
      
      <p style={styles.unverifiedHint}>
        The verification email may take a few minutes. Please check your spam folder.
      </p>
      
      <button 
        onClick={onResendVerification} 
        disabled={cooldown}
        style={buttonStyle}
      >
        {cooldown ? 'Please wait...' : 'Resend Verification Email'}
      </button>
    </div>
  );
};

export default UnverifiedEmailSection;