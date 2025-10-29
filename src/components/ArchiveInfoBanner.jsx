// ArchiveInfoBanner.jsx
// Component to inform users about archive cleanup policy

import React, { useState } from 'react';
import { COLORS, LAYOUT } from '../../constants';

const ArchiveInfoBanner = ({ onClose }) => {
  const [dismissed, setDismissed] = useState(false);

  const handleDismiss = () => {
    setDismissed(true);
    if (onClose) onClose();
    // Store dismissal in localStorage
    localStorage.setItem('archive-info-dismissed', 'true');
  };

  // Check if user has already dismissed this
  const wasDismissed = localStorage.getItem('archive-info-dismissed') === 'true';

  if (dismissed || wasDismissed) {
    return null;
  }

  return (
    <div style={styles.banner}>
      <div style={styles.content}>
        <div style={styles.icon}>
          ℹ️
        </div>
        <div style={styles.text}>
          <strong>Archive Cleanup:</strong> Archived items older than 90 days are automatically moved to deep storage. 
          Your transaction history is always preserved, but old archived listings won't clutter your dashboard.
        </div>
        <button onClick={handleDismiss} style={styles.closeButton}>
          ✕
        </button>
      </div>
    </div>
  );
};

const styles = {
  banner: {
    backgroundColor: `${COLORS.primary}10`,
    border: `1px solid ${COLORS.primary}30`,
    borderRadius: LAYOUT.borderRadius.md,
    marginBottom: LAYOUT.spacing.lg,
    padding: LAYOUT.spacing.md,
  },
  content: {
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.md,
  },
  icon: {
    fontSize: '1.25rem',
    flexShrink: 0,
  },
  text: {
    flex: 1,
    fontSize: '0.9rem',
    color: COLORS.text.secondary,
    lineHeight: 1.4,
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '1.2rem',
    color: COLORS.text.secondary,
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: '4px',
    flexShrink: 0,
  },
};

export default ArchiveInfoBanner;