// TestButtons.jsx
// Component for Firebase testing action buttons

import React from 'react';
import { styles } from './styles';

const TestButtons = ({ onRunDiagnostics, onTestListing, onTestStorage }) => {
  return (
    <div style={styles.buttonGroup}>
      <button 
        onClick={onRunDiagnostics} 
        style={styles.button}
      >
        Re-run Diagnostics
      </button>
      
      <button 
        onClick={onTestListing} 
        style={styles.button}
      >
        Test Listing Write/Delete
      </button>
      
      <button 
        onClick={onTestStorage} 
        style={styles.button}
      >
        Test Storage
      </button>
    </div>
  );
};

export default TestButtons;