// src/components/PurchaseButton.jsx
import React, { useState } from 'react';
import { auth } from '../services/firebase';
import { calculateFees } from '../services/stripe';
import { COLORS, LAYOUT } from '../constants';
import StripeCheckout from './StripeCheckout';

// Modern SVG Icons
const ShoppingBagIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <path d="M16 10a4 4 0 0 1-8 0"></path>
  </svg>
);

const CheckCircleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22,4 12,14.01 9,11.01"></polyline>
  </svg>
);

function PurchaseButton({ listing, className = '', compact = false }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [purchaseConfirmed, setPurchaseConfirmed] = useState(false);
  const user = auth.currentUser;

  // Don't show purchase button if user is the seller or not logged in
  if (!user || !listing || (listing.sellerId === user.uid || listing.createdBy === user.uid) || listing.status === 'sold') {
    return null;
  }

  const fees = calculateFees(listing.price);

  const handlePurchaseClick = () => {
    if (!user.emailVerified) {
      alert('Please verify your email before making a purchase.');
      return;
    }
    setShowCheckout(true);
  };

  const handlePurchaseSuccess = (result) => {
    setPurchaseConfirmed(true);
    setShowCheckout(false);
    
    setTimeout(() => {
      alert(`Purchase successful! You've bought "${listing.title}" for $${fees.total}. Check your email for receipt details.`);
      window.location.reload();
    }, 500);
  };

  const handlePurchaseCancel = () => {
    setShowCheckout(false);
  };

  if (purchaseConfirmed) {
    return (
      <div style={buttonStyles.confirmed}>
        <CheckCircleIcon />
        <span>Purchase Complete!</span>
      </div>
    );
  }

  return (
    <>
      <button 
        onClick={handlePurchaseClick}
        style={{
          ...buttonStyles.base,
          ...(compact ? buttonStyles.compact : buttonStyles.full),
          ...(listing.status === 'sold' ? buttonStyles.disabled : {}),
        }}
        disabled={listing.status === 'sold'}
        onMouseEnter={(e) => {
          if (listing.status !== 'sold') {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = `0 6px 20px ${COLORS.primary}40`;
          }
        }}
        onMouseLeave={(e) => {
          if (listing.status !== 'sold') {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = `0 4px 12px ${COLORS.primary}30`;
          }
        }}
      >
        <ShoppingBagIcon />
        <div style={compact ? buttonStyles.contentCompact : buttonStyles.content}>
          <div style={buttonStyles.text}>{compact ? 'Buy Now' : 'Buy Now'}</div>
          <div style={buttonStyles.price}>${fees.total}</div>
        </div>
      </button>

      {showCheckout && (
        <StripeCheckout 
          listing={listing}
          onSuccess={handlePurchaseSuccess}
          onCancel={handlePurchaseCancel}
        />
      )}
    </>
  );
}

const buttonStyles = {
  base: {
    background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
    color: COLORS.white,
    border: 'none',
    borderRadius: LAYOUT.borderRadius.md,
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
    width: '100%',
    justifyContent: 'center',
    boxShadow: `0 4px 12px ${COLORS.primary}30`,
    transform: 'translateY(0)',
  },
  compact: {
    padding: `${LAYOUT.spacing.sm} ${LAYOUT.spacing.md}`,
  },
  full: {
    padding: `${LAYOUT.spacing.md} ${LAYOUT.spacing.lg}`,
  },
  disabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
    background: COLORS.gray,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: LAYOUT.spacing.xs,
  },
  contentCompact: {
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.xs,
  },
  text: {
    fontWeight: '600',
    fontSize: '0.875rem',
  },
  price: {
    fontWeight: '700',
    fontSize: '0.875rem',
  },
  confirmed: {
    background: `linear-gradient(135deg, ${COLORS.success}, #43a047)`,
    color: COLORS.white,
    borderRadius: LAYOUT.borderRadius.md,
    padding: `${LAYOUT.spacing.md} ${LAYOUT.spacing.lg}`,
    display: 'flex',
    alignItems: 'center',
    gap: LAYOUT.spacing.sm,
    fontWeight: '600',
    width: '100%',
    justifyContent: 'center',
  },
};

export default PurchaseButton;