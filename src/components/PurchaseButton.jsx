// src/components/PurchaseButton.jsx
import React, { useState } from 'react';
import { auth } from '../services/firebase';
import { calculateFees } from '../services/stripe';
import StripeCheckout from './StripeCheckout';

function PurchaseButton({ listing, className = '', compact = false }) {
  const [showCheckout, setShowCheckout] = useState(false);
  const [purchaseConfirmed, setPurchaseConfirmed] = useState(false);
  const user = auth.currentUser;

  // Don't show purchase button if user is the seller or not logged in
  if (!user || !listing || listing.createdBy === user.uid || listing.status === 'sold') {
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
      alert(`🎉 Purchase successful! You've bought "${listing.title}" for $${fees.total}. Check your email for receipt details.`);
      window.location.reload();
    }, 500);
  };

  const handlePurchaseCancel = () => {
    setShowCheckout(false);
  };

  if (purchaseConfirmed) {
    return (
      <div className="purchase-confirmed">
        <span className="confirmed-icon">✅</span>
        <span>Purchase Complete!</span>
      </div>
    );
  }

  return (
    <>
      <button 
        onClick={handlePurchaseClick}
        className={`purchase-button ${className} ${compact ? 'compact' : ''}`}
        disabled={listing.status === 'sold'}
      >
        <span className="purchase-icon">🛒</span>
        <div className={compact ? "purchase-content-compact" : "purchase-content"}>
          <div className="purchase-text">{compact ? 'Buy' : 'Buy Now'}</div>
          <div className="purchase-price">${fees.total}</div>
        </div>
        {!compact && <div className="purchase-arrow">→</div>}
      </button>

      {showCheckout && (
        <StripeCheckout 
          listing={listing}
          onSuccess={handlePurchaseSuccess}
          onCancel={handlePurchaseCancel}
        />
      )}

      <style jsx>{`
        .purchase-button {
          background: linear-gradient(135deg, #2e7d32, #388e3c);
          color: white;
          border: none;
          border-radius: 12px;
          padding: 16px 20px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 180px;
        }

        .purchase-button:hover:not(:disabled) {
          transform: translateY(-2px);
          background: linear-gradient(135deg, #388e3c, #43a047);
        }

        .purchase-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .purchase-button.compact {
          min-width: 100px;
          padding: 10px 14px;
          font-size: 0.85rem;
        }

        .purchase-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .purchase-content-compact {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .purchase-confirmed {
          background: linear-gradient(135deg, #4caf50, #66bb6a);
          color: white;
          border-radius: 12px;
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 600;
        }
      `}</style>
    </>
  );
}

export default PurchaseButton;