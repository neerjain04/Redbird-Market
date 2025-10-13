// VerifyEmail.jsx
// Refactored email verification page with extracted components

import React from 'react';
import { styles } from './styles';
import useEmailVerification from './useEmailVerification';
import VerificationStatus from './VerificationStatus';
import ErrorActions from './ErrorActions';

const VerifyEmail = () => {
  const {
    status,
    errorMsg,
    retryVerification,
    resendEmail,
    goToLogin
  } = useEmailVerification();

  const shouldShowHelpText = status !== 'success' && status !== 'ready' && status !== 'applying';

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Email Verification</h1>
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
          <p style={styles.helpText}>
            If this keeps happening, open the link in a private window or 
            request a new verification email from the login page.
          </p>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;