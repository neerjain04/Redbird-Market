// src/pages/Welcome/EmptyState.jsx
import React from 'react';
import { welcomeStyles } from './styles';

const EmptyState = () => {
  return (
    <div style={welcomeStyles.emptyState}>
      <h3 style={welcomeStyles.emptyTitle}>No items found</h3>
      <p style={welcomeStyles.emptyText}>
        Try adjusting your search or filter criteria to find what you're looking for.
      </p>
    </div>
  );
};

export default EmptyState;