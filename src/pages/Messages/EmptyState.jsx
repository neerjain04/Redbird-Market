// Messages/EmptyState.jsx
// Component for displaying empty messages state

import React from 'react';
import { styles } from './styles';

const EmptyState = () => {
  return (
    <div style={styles.emptyStateContainer}>
      <p style={styles.emptyStateText}>
        No conversations yet. Start messaging by contacting sellers!
      </p>
    </div>
  );
};

export default EmptyState;