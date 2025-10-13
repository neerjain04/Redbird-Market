// ErrorDisplay.jsx
// Component for displaying error messages and details

import React from 'react';
import { styles } from './styles';

const ErrorDisplay = ({ error, lastErrorDetail }) => {
  if (!error && !lastErrorDetail) return null;

  return (
    <>
      {error && (
        <div style={styles.errorMessage}>
          {error}
        </div>
      )}
      
      {lastErrorDetail && (
        <pre style={styles.errorDetail}>
          {JSON.stringify(lastErrorDetail, null, 2)}
        </pre>
      )}
    </>
  );
};

export default ErrorDisplay;