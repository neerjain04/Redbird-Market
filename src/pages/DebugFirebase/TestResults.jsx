// TestResults.jsx
// Component for displaying test results and status information

import React from 'react';
import { styles } from './styles';

const TestResults = ({ 
  writeResult, 
  listingSample, 
  listingWriteTest, 
  storageTest,
  error 
}) => {
  return (
    <div>
      {/* Write Test Result */}
      <h3 style={styles.sectionTitle}>Test Write Result</h3>
      <p style={styles.testResult}>
        {writeResult 
          ? `Doc ID: ${writeResult}` 
          : 'No write (either not logged in yet OR blocked by rules)'
        }
      </p>

      {/* Recent Listings */}
      <h3 style={styles.sectionTitle}>Recent Listings (max 3)</h3>
      <pre style={styles.listingsBlock}>
        {JSON.stringify(listingSample, null, 2)}
      </pre>

      {/* Listing Write Test Status */}
      {listingWriteTest && (
        <div style={styles.testStatus}>
          <strong>Listing Write Test:</strong> {listingWriteTest}
        </div>
      )}

      {/* Storage Test Status */}
      {storageTest && (
        <div style={styles.testStatus}>
          <strong>Storage Test:</strong> {storageTest}
        </div>
      )}

      {/* Help Text */}
      {!error && !listingWriteTest && (
        <p style={styles.helpText}>
          If writes hang: disable VPN/ad-block for firebase.googleapis.com or switch network. 
          We forced long-polling; reload once.
        </p>
      )}
    </div>
  );
};

export default TestResults;