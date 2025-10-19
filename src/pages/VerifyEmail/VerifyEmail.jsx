// VerifyEmail.jsx
// Modern email verification page with professional design

import React from 'react';
import { styles } from './styles';
import useEmailVerification from './useEmailVerification';
import VerificationStatus from './VerificationStatus';
import ErrorActions from './ErrorActions';
import { CheckCircleIcon } from '../../components/Icons';

const VerifyEmail = () => {
  const {
    status,
    errorMsg,
    retryVerification,
    resendEmail,
    goToLogin
  } = useEmailVerification();

  const shouldShowHelpText = status !== 'success' && status !== 'ready' && status !== 'applying';
  const isSuccess = status === 'success' || status === 'alreadyVerified';

  return (
    <div style={styles.container}>
      {/* Background decoration */}
      <div style={styles.backgroundDecoration}></div>
      
      <div style={styles.card}>
        {/* Header with icon */}
        <div style={styles.header}>
          <div style={styles.iconContainer}>
            {isSuccess ? (
              <div style={styles.successIcon}>✓</div>
            ) : (
              <div style={styles.logoIcon}>
                <span style={styles.logoText}>RM</span>
              </div>
            )}
          </div>
          <h1 style={styles.title}>Email Verification</h1>
          {!isSuccess && (
            <p style={styles.subtitle}>Verifying your Illinois State University email address</p>
          )}
        </div>
        
        <VerificationStatus
          status={status}
          errorMsg={errorMsg}
          onRetry={retryVerification}
          onResend={resendEmail}
          onGoToLogin={goToLogin}
        />
        
        {status === 'error' && (
          <ErrorActions
            onRetry={retryVerification}
            onResend={resendEmail}
            onGoToLogin={goToLogin}
          />
        )}
        
        {shouldShowHelpText && (
          <div style={styles.helpTextContainer}>
            <p style={styles.helpText}>
              💡 <strong>Tip:</strong> If this keeps happening, open the link in a private window or 
              request a new verification email from the login page.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;