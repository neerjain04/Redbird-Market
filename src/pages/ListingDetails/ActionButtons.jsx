// ActionButtons.jsx
// Component for purchase, message, and schedule meeting buttons

import React from 'react';
import PurchaseButton from '../../components/PurchaseButton';
import ScheduleMeetButton from '../../components/ScheduleMeetButton';
import { styles } from './styles';

const ActionButtons = ({ listing, seller, onMessageSeller, isOwner }) => {
  // Don't show actions if user is the seller
  if (isOwner) {
    return (
      <div style={styles.ownerMessage}>
        <p style={styles.ownerText}>
          📦 This is your listing
        </p>
        <p style={styles.ownerSubtext}>
          You can edit this listing from your dashboard or "My Items" page
        </p>
      </div>
    );
  }

  return (
    <div style={styles.actionButtons}>
      {/* Purchase Button - primary action */}
      <PurchaseButton listing={listing} />
      
      {/* Message Seller button - secondary action */}
      <button 
        onClick={onMessageSeller} 
        style={styles.messageButton}
      >
        Message Seller
      </button>
      
      {/* Meeting schedule button */}
      <ScheduleMeetButton
        recipientId={seller?.id}
        recipientName={seller?.name}
      />
    </div>
  );
};

export default ActionButtons;