// DiagnosticsSection.jsx
// Component for displaying Firebase configuration and connection info

import React from 'react';
import { styles } from './styles';

const DiagnosticsSection = ({ info }) => {
  return (
    <div>
      <h3 style={styles.sectionTitle}>Firebase Configuration & Status</h3>
      <pre style={styles.codeBlock}>
        {JSON.stringify(info, null, 2)}
      </pre>
    </div>
  );
};

export default DiagnosticsSection;