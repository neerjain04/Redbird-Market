// ErrorDisplay.jsx
// Component for displaying login error messages

import React from 'react';
import { styles } from './styles';

const ErrorDisplay = ({ errorMsg }) => {
  if (!errorMsg) return null;

  return (
    <div style={styles.errorContainer}>
      {errorMsg}
      {navigator.onLine === false && (
        <div style={styles.offlineIndicator}>
          Browser reports you are offline.
        </div>
      )}
    </div>
  );
};

export default ErrorDisplay;