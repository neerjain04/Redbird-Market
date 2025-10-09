// src/components/StripeCheckout.jsx
import React, { useState, useEffect } from 'react';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import stripePromise, { calculateFees, PAYMENT_STATUS } from '../services/stripe';
import { auth, db } from '../services/firebase';
import { doc, addDoc, collection, updateDoc, serverTimestamp } from 'firebase/firestore';

// Stripe Card Element styling to match ISU theme
const cardElementOptions = {
  style: {
    base: {
      fontSize: '16px',
      color: '#333',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      '::placeholder': {
        color: '#aaa',
      },
      padding: '12px',
    },
    invalid: {
      color: '#CE1126',
      iconColor: '#CE1126',
    },
    complete: {
      color: '#4caf50',
      iconColor: '#4caf50',
    },
  },
  hidePostalCode: false,
};

// Main checkout form component
function CheckoutForm({ listing, onSuccess, onCancel }) {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [paymentSucceeded, setPaymentSucceeded] = useState(false);
  const [clientSecret, setClientSecret] = useState('');
  const user = auth.currentUser;

  const fees = calculateFees(listing.price);

  // Create payment intent when component mounts
  useEffect(() => {
    const createPaymentIntent = async () => {
      try {
        const { httpsCallable } = await import('firebase/functions');
        const { functions } = await import('../services/firebase');
        
        const createCheckoutSession = httpsCallable(functions, 'createCheckoutSession');
        
        const result = await createCheckoutSession({
          listingId: listing.id,
          listingTitle: listing.title,
          amount: Math.round(listing.price * 100), // Convert to cents
          sellerId: listing.createdBy,
        });
        
        setClientSecret(result.data.clientSecret);
        console.log('Payment intent created successfully');
      } catch (err) {
        setError('Failed to initialize payment. Please try again.');
        console.error('Payment intent creation failed:', err);
      }
    };

    if (listing && user) {
      createPaymentIntent();
    }
  }, [listing, user]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);
    setError(null);

    const cardElement = elements.getElement(CardElement);

    try {
      // Create payment method
      const { error: paymentMethodError, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          name: user.displayName || user.email,
          email: user.email,
        },
      });

      if (paymentMethodError) {
        throw new Error(paymentMethodError.message);
      }

      // Confirm payment with Stripe
      const { error: confirmError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: paymentMethod.id
      });

      if (confirmError) {
        throw new Error(confirmError.message);
      }

      if (paymentIntent.status === 'succeeded') {
        console.log('Payment confirmed successfully');
        
        // Create transaction record in Firestore
        const transactionData = {
          stripePaymentIntentId: paymentIntent.id,
          listingId: listing.id,
          listingTitle: listing.title,
          itemName: listing.title,
          buyerId: user.uid,
          buyerEmail: user.email,
          sellerId: listing.createdBy,
          amount: Math.round(listing.price * 100), // Store in cents
          sellerAmount: Math.round(listing.price * 100 * 0.95), // 95% to seller (5% platform fee)
          platformFee: Math.round(listing.price * 100 * 0.05), // 5% platform fee
          status: 'completed',
          paymentMethodId: paymentMethod.id,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };

        const transactionRef = await addDoc(collection(db, 'transactions'), transactionData);
        console.log('Transaction created:', transactionRef.id);

        // Update listing status to sold
        await updateDoc(doc(db, 'listings', listing.id), {
          status: 'sold',
          soldAt: serverTimestamp(),
          soldTo: user.uid,
          transactionId: transactionRef.id,
        });

        setPaymentSucceeded(true);
        
        // Call success callback after a short delay
        setTimeout(() => {
          onSuccess({
            transactionId: transactionRef.id,
            paymentIntent,
            listing,
          });
        }, 1500);
      } else {
        throw new Error('Payment was not completed successfully');
      }

    } catch (err) {
      setError(err.message || 'Payment failed. Please try again.');
      console.error('Payment error:', err);
    } finally {
      setProcessing(false);
    }
  };

  if (paymentSucceeded) {
    return (
      <div className="checkout-success">
        <div className="success-animation">
          <span className="success-icon">🎉</span>
          <h2>Payment Successful!</h2>
          <p>Your purchase of "{listing.title}" has been completed.</p>
          <div className="success-details">
            <div className="detail-row">
              <span>Item:</span>
              <span>{listing.title}</span>
            </div>
            <div className="detail-row">
              <span>Amount:</span>
              <span>${fees.total}</span>
            </div>
            <div className="detail-row">
              <span>Transaction ID:</span>
              <span>#{Date.now()}</span>
            </div>
          </div>
        </div>

        <style jsx>{`
          .checkout-success {
            text-align: center;
            padding: 40px;
            background: linear-gradient(135deg, #e8f5e8, #f0f9ff);
            border-radius: 16px;
            border: 2px solid #4caf50;
          }

          .success-animation {
            animation: successBounce 0.6s ease-out;
          }

          .success-icon {
            font-size: 4rem;
            display: block;
            margin-bottom: 20px;
            animation: celebrate 1s ease-in-out infinite;
          }

          .checkout-success h2 {
            color: #2e7d32;
            margin-bottom: 10px;
            font-size: 1.8rem;
          }

          .checkout-success p {
            color: #555;
            margin-bottom: 20px;
            font-size: 1.1rem;
          }

          .success-details {
            background: white;
            border-radius: 12px;
            padding: 20px;
            margin-top: 20px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          }

          .detail-row {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            border-bottom: 1px solid #eee;
          }

          .detail-row:last-child {
            border-bottom: none;
          }

          .detail-row span:first-child {
            font-weight: 600;
            color: #666;
          }

          .detail-row span:last-child {
            color: var(--isu-red);
            font-weight: 600;
          }

          @keyframes successBounce {
            0% { transform: scale(0.8) translateY(20px); opacity: 0; }
            50% { transform: scale(1.05) translateY(-5px); opacity: 1; }
            100% { transform: scale(1) translateY(0); }
          }

          @keyframes celebrate {
            0%, 100% { transform: rotate(-5deg) scale(1); }
            50% { transform: rotate(5deg) scale(1.1); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <div className="checkout-header">
        <h2 className="checkout-title">
          <span className="checkout-icon">💳</span>
          Complete Your Purchase
        </h2>
        <p className="checkout-subtitle">
          You're buying "{listing.title}" from the RedBird Market
        </p>
      </div>

      <div className="payment-summary">
        <div className="summary-header">
          <span className="summary-icon">📋</span>
          <h3>Payment Summary</h3>
        </div>
        <div className="summary-details">
          <div className="summary-row">
            <span>Item Price:</span>
            <span>${fees.subtotal}</span>
          </div>
          <div className="summary-row">
            <span>Service Fee (5%):</span>
            <span>${fees.serviceFee}</span>
          </div>
          <div className="summary-row">
            <span>Processing Fee:</span>
            <span>${fees.stripeFee}</span>
          </div>
          <div className="summary-row total-row">
            <span>Total:</span>
            <span>${fees.total}</span>
          </div>
        </div>
      </div>

      <div className="card-section">
        <label className="card-label">
          <span className="label-icon">💳</span>
          Payment Information
        </label>
        <div className="card-element-wrapper">
          <CardElement options={cardElementOptions} />
        </div>
      </div>

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <div className="checkout-actions">
        <button
          type="button"
          onClick={onCancel}
          className="cancel-button"
          disabled={processing}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!stripe || processing}
          className="pay-button"
        >
          {processing ? (
            <>
              <span className="button-spinner"></span>
              Processing...
            </>
          ) : (
            <>
              <span className="pay-icon">🚀</span>
              Pay ${fees.total}
            </>
          )}
        </button>
      </div>

      <div className="security-notice">
        <span className="security-icon">🔒</span>
        <span>Your payment information is secure and encrypted</span>
      </div>

      <style jsx>{`
        .checkout-form {
          max-width: 500px;
          margin: 0 auto;
          padding: 30px;
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.15);
          border: 1px solid rgba(206, 17, 38, 0.1);
        }

        .checkout-header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 2px solid var(--border-light);
        }

        .checkout-title {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0 0 10px 0;
        }

        .checkout-icon {
          font-size: 2rem;
          animation: gentle-bounce 2s ease-in-out infinite;
        }

        .checkout-subtitle {
          color: var(--text-secondary);
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .payment-summary {
          background: linear-gradient(135deg, #f8f9ff, #fff8f8);
          border: 1px solid #e3f2fd;
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 25px;
        }

        .summary-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
        }

        .summary-icon {
          font-size: 1.3rem;
        }

        .summary-header h3 {
          margin: 0;
          font-size: 1.2rem;
          color: var(--text-primary);
        }

        .summary-details {
          space-y: 8px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;
          font-size: 0.95rem;
        }

        .summary-row:not(.total-row) {
          color: var(--text-secondary);
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }

        .total-row {
          font-weight: 700;
          font-size: 1.1rem;
          color: var(--isu-red);
          border-top: 2px solid var(--isu-red);
          margin-top: 10px;
          padding-top: 12px;
        }

        .card-section {
          margin-bottom: 20px;
        }

        .card-label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 10px;
          font-size: 0.95rem;
        }

        .label-icon {
          font-size: 1.2rem;
        }

        .card-element-wrapper {
          background: white;
          border: 2px solid var(--border-light);
          border-radius: 12px;
          padding: 16px;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }

        .card-element-wrapper:focus-within {
          border-color: var(--isu-red);
          box-shadow: 0 0 0 3px rgba(206, 17, 38, 0.1);
          transform: translateY(-1px);
        }

        .error-message {
          background: #fee;
          border: 1px solid #fcc;
          border-radius: 10px;
          padding: 12px;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: #c33;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .error-icon {
          font-size: 1.1rem;
          flex-shrink: 0;
        }

        .checkout-actions {
          display: flex;
          gap: 15px;
          margin-bottom: 20px;
        }

        .cancel-button {
          flex: 1;
          padding: 14px;
          background: #f5f5f5;
          color: #666;
          border: 2px solid #ddd;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .cancel-button:hover:not(:disabled) {
          background: #eee;
          border-color: #ccc;
          transform: translateY(-1px);
        }

        .cancel-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .pay-button {
          flex: 2;
          padding: 14px;
          background: linear-gradient(135deg, var(--isu-red), var(--isu-dark-red));
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 4px 15px rgba(206, 17, 38, 0.3);
        }

        .pay-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(206, 17, 38, 0.4);
        }

        .pay-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .button-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        .pay-icon {
          font-size: 1.1rem;
        }

        .security-notice {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 0.85rem;
          color: var(--text-muted);
          text-align: center;
        }

        .security-icon {
          color: #4caf50;
        }

        @keyframes gentle-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .checkout-form {
            margin: 20px;
            padding: 25px 20px;
          }
          
          .checkout-title {
            font-size: 1.5rem;
          }
          
          .checkout-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </form>
  );
}

// Main Stripe Checkout wrapper component
function StripeCheckout({ listing, onSuccess, onCancel }) {
  return (
    <div className="stripe-checkout-wrapper">
      <Elements stripe={stripePromise}>
        <CheckoutForm 
          listing={listing} 
          onSuccess={onSuccess} 
          onCancel={onCancel} 
        />
      </Elements>

      <style jsx>{`
        .stripe-checkout-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
          backdrop-filter: blur(5px);
        }
      `}</style>
    </div>
  );
}

export default StripeCheckout;