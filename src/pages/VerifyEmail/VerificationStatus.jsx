// VerificationStatus.jsx
// Component for displaying verification status content

import React from 'react';
import { styles } from './styles';

const VerificationStatus = ({ status, errorMsg, onRetry, onResend, onGoToLogin }) => {
  const renderContent = () => {
    switch (status) {
      case 'init':
        return (
          <p style={styles.statusText}>Validating link...</p>
        );

      case 'ready':
      case 'applying':
        return (
          <p style={styles.statusText}>Verifying your email...</p>
        );

      case 'success':
        return (
          <p style={styles.successText}>
            Email verified! Redirecting to marketplace...
          </p>
        );

      case 'resent':
        return (
          <p style={styles.successText}>
            A new verification email was sent. Check your inbox.
          </p>
        );

      case 'invalid':
        return (
          <>
            <p style={styles.errorText}>Invalid verification link.</p>
            <button onClick={onGoToLogin} style={styles.primaryButton}>
              Go to Login
            </button>
          </>
        );

      case 'error':
        return (
          <>
            <p style={styles.errorText}>Problem verifying email.</p>
            <p style={styles.errorDetail}>{errorMsg}</p>
            <div style={styles.actionsContainer}>
              <button onClick={onRetry} style={styles.primaryButton}>
                Retry
              </button>
              <button onClick={onResend} style={styles.secondaryButton}>
                Resend Email
              </button>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return <>{renderContent()}</>;
};

export default VerificationStatus;