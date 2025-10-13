// ErrorActions.jsx
// Component for displaying error recovery actions

import React from 'react';
import { styles } from './styles';

const ErrorActions = ({ onRetry, onResend, onGoToLogin }) => {
  return (
    <div style={styles.errorActionsContainer}>
      <div style={styles.actionsTitle}>
        <p>Having trouble? Try these options:</p>
      </div>
      
      <div style={styles.actionsList}>
        <button 
          onClick={onRetry} 
          style={styles.actionButton}
        >
          Try Again
        </button>
        
        <button 
          onClick={onResend} 
          style={styles.actionButton}
        >
          Resend Verification Email
        </button>
        
        <button 
          onClick={onGoToLogin} 
          style={{...styles.actionButton, ...styles.secondaryAction}}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default ErrorActions;