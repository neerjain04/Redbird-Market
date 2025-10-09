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
    console.log('Purchase successful:', result);
    setPurchaseConfirmed(true);
    setShowCheckout(false);
    
    // Show success message and redirect after delay
    setTimeout(() => {
      alert(`🎉 Purchase successful! You've bought "${listing.title}" for $${fees.total}. Check your email for receipt details.`);
      // Optionally redirect to a success page or transactions page
      window.location.reload(); // Refresh to show updated listing status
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
          box-shadow: 0 4px 15px rgba(46, 125, 50, 0.3);
          min-width: 180px;
          position: relative;
          overflow: hidden;
        }

        .purchase-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.5s ease;
        }

        .purchase-button:hover::before {
          left: 100%;
        }

        .purchase-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(46, 125, 50, 0.4);
          background: linear-gradient(135deg, #388e3c, #43a047);
        }

        .purchase-button:active:not(:disabled) {
          transform: translateY(0);
        }

        .purchase-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .purchase-icon {
          font-size: 1.3rem;
          animation: cart-bounce 2s ease-in-out infinite;
        }

        .purchase-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .purchase-text {
          font-size: 1rem;
          font-weight: 600;
          line-height: 1.2;
        }

        .purchase-price {
          font-size: 0.9rem;
          opacity: 0.9;
          font-weight: 500;
        }

        .purchase-arrow {
          font-size: 1.2rem;
          font-weight: bold;
          transition: transform 0.3s ease;
        }

        .purchase-button:hover .purchase-arrow {
          transform: translateX(3px);
        }

        .purchase-button.compact {
          min-width: 100px;
          padding: 10px 14px;
          font-size: 0.85rem;
        }

        .purchase-content-compact {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .purchase-button.compact .purchase-text {
          font-size: 0.85rem;
        }

        .purchase-button.compact .purchase-price {
          font-size: 0.8rem;
        }

        .purchase-button.compact .purchase-icon {
          font-size: 1.1rem;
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
          box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
          animation: success-pulse 1s ease-out;
        }

        .confirmed-icon {
          font-size: 1.3rem;
          animation: success-bounce 0.6s ease-out;
        }

        @keyframes cart-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }

        @keyframes success-pulse {
          0% { transform: scale(0.95); opacity: 0.8; }
          50% { transform: scale(1.02); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }

        @keyframes success-bounce {
          0% { transform: scale(0.8); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }

        @media (max-width: 768px) {
          .purchase-button {
            min-width: 160px;
            padding: 14px 16px;
            font-size: 0.95rem;
          }
          
          .purchase-icon {
            font-size: 1.2rem;
          }
        }
      `}</style>
    </>
  );
}

export default PurchaseButton;