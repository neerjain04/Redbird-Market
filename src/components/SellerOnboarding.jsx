// src/components/SellerOnboarding.jsx
import React, { useState, useEffect } from 'react';
import { auth, db } from '../services/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { STRIPE_CONFIG } from '../services/stripe';
import { COLORS } from '../constants';

function SellerOnboarding({ user, onComplete }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sellerStatus, setSellerStatus] = useState(null);
  const [accountLink, setAccountLink] = useState(null);

  useEffect(() => {
    checkSellerStatus();
  }, [user]);

  const checkSellerStatus = async () => {
    if (!user) return;

    try {
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      
      if (userSnap.exists()) {
        const userData = userSnap.data();
        setSellerStatus(userData.sellerStatus || 'not_started');
        
        // If they have a pending account, check if we need to refresh the link
        if (userData.stripeConnectAccountId && userData.sellerStatus === 'pending') {
          // Account exists but onboarding not complete
          console.log('Seller has pending Connect account:', userData.stripeConnectAccountId);
        }
      }
    } catch (err) {
      console.error('Error checking seller status:', err);
      setError('Failed to check seller status');
    }
  };

  const startSellerOnboarding = async () => {
    setLoading(true);
    setError(null);

    try {
      // Call Firebase Callable Function to create Connect Express account
      const { httpsCallable } = await import('firebase/functions');
      const { functions } = await import('../services/firebase');
      
      const createSellerAccount = httpsCallable(functions, 'createSellerAccount');
      
      const result = await createSellerAccount({
        email: user.email,
        name: user.displayName || user.email.split('@')[0],
      });
      
      // Store the account link for user to complete onboarding
      setAccountLink(result.data.onboardingUrl);
      
      // Update user status in Firestore
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        stripeConnectAccountId: result.data.accountId,
        sellerStatus: 'pending',
        sellerOnboardingStarted: new Date(),
      });

      setSellerStatus('pending');
      
    } catch (err) {
      console.error('Error starting seller onboarding:', err);
      setError(err.message || 'Failed to start seller setup');
    } finally {
      setLoading(false);
    }
  };

  const continueOnboarding = async () => {
    setLoading(true);
    setError(null);

    try {
      // Get fresh onboarding link for existing account
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      const userData = userSnap.data();

      // Call the same function - it will return a new onboarding link for existing accounts
      const { httpsCallable } = await import('firebase/functions');
      const { functions } = await import('../services/firebase');
      
      const createSellerAccount = httpsCallable(functions, 'createSellerAccount');
      
      const result = await createSellerAccount({
        email: user.email,
        name: user.displayName || user.email.split('@')[0],
      });

      setAccountLink(result.data.onboardingUrl);
      
    } catch (err) {
      console.error('Error refreshing onboarding link:', err);
      setError(err.message || 'Failed to refresh onboarding');
    } finally {
      setLoading(false);
    }
  };

  const renderStatus = () => {
    switch (sellerStatus) {
      case 'not_started':
        return (
          <div className="onboarding-start">
            <div className="status-header">
              <div className="status-icon">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="#CE1126"/>
                  <path d="M19 15L20.18 19.24L24 20L20.18 20.76L19 25L17.82 20.76L14 20L17.82 19.24L19 15Z" fill="#CE1126"/>
                </svg>
              </div>
              <h2>Start Selling on RedBird Market</h2>
            </div>
            <p className="status-description">
              To sell items and receive payments, you need to set up your seller account. 
              This process is secure and handled by Stripe.
            </p>
            <div className="benefits-list">
              <div className="benefit-item">
                <div className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2v20m5-5l-5 5-5-5m9-11h-4l-1-2H8l-1 2H3v2h18V6z" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span>Get paid directly to your bank account</span>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span>Secure payments and fraud protection</span>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span>Track your sales and earnings</span>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span>Only {(STRIPE_CONFIG.platformFeePercentage * 100)}% platform fee</span>
              </div>
            </div>
            <button 
              onClick={startSellerOnboarding}
              disabled={loading}
              className="onboarding-button primary"
            >
              {loading ? (
                <>
                  <span className="button-spinner"></span>
                  Setting up...
                </>
              ) : (
                'Become a Seller'
              )}
            </button>
          </div>
        );

      case 'pending':
        return (
          <div className="onboarding-pending">
            <div className="status-header">
              <span className="status-icon">⏳</span>
              <h2>Complete Your Seller Setup</h2>
            </div>
            <p className="status-description">
              You've started the seller registration process. Complete your setup with Stripe 
              to start receiving payments.
            </p>
            <div className="pending-actions">
              {accountLink ? (
                <a 
                  href={accountLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="onboarding-button primary"
                >
                  <span className="button-icon">🔗</span>
                  Complete Setup with Stripe
                </a>
              ) : (
                <button 
                  onClick={continueOnboarding}
                  disabled={loading}
                  className="onboarding-button secondary"
                >
                  {loading ? (
                    <>
                      <span className="button-spinner"></span>
                      Loading...
                    </>
                  ) : (
                    <>
                      <span className="button-icon">🔄</span>
                      Continue Setup
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        );

      case 'active':
        return (
          <div className="onboarding-complete">
            <div className="status-header">
              <span className="status-icon">✅</span>
              <h2>You're All Set!</h2>
            </div>
            <p className="status-description">
              Your seller account is active. You can now list items and receive payments 
              directly to your bank account.
            </p>
            <div className="seller-stats">
              <div className="stat-item">
                <span className="stat-label">Platform Fee:</span>
                <span className="stat-value">{(STRIPE_CONFIG.platformFeePercentage * 100)}%</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Payout Schedule:</span>
                <span className="stat-value">Next business day</span>
              </div>
            </div>
            <button 
              onClick={onComplete}
              className="onboarding-button primary"
            >
              <span className="button-icon">📝</span>
              Start Listing Items
            </button>
          </div>
        );

      default:
        return (
          <div className="onboarding-error">
            <span className="status-icon">❓</span>
            <h2>Unknown Status</h2>
            <p>Please try refreshing the page or contact support.</p>
          </div>
        );
    }
  };

  return (
    <div className="seller-onboarding">
      {renderStatus()}
      
      {error && (
        <div className="error-message">
          <span className="error-icon">!</span>
          <span>{error}</span>
        </div>
      )}

      <style jsx>{`
        .seller-onboarding {
          max-width: 600px;
          margin: 0 auto;
          padding: 30px;
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          border: 1px solid #e5e7eb;
        }

        .status-header {
          text-align: center;
          margin-bottom: 20px;
        }

        .status-icon {
          display: flex;
          justify-content: center;
          margin-bottom: 15px;
          animation: gentle-bounce 2s ease-in-out infinite;
        }

        .status-header h2 {
          color: #1f2937;
          font-size: 1.8rem;
          font-weight: 700;
          margin: 0;
        }

        .status-description {
          color: #6b7280;
          font-size: 1.1rem;
          line-height: 1.6;
          text-align: center;
          margin-bottom: 30px;
        }

        .benefits-list {
          margin-bottom: 30px;
        }

        .benefit-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 0;
          color: #1f2937;
          font-size: 1rem;
        }

        .benefit-icon {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 32px;
          height: 32px;
          background: #f0f9ff;
          border-radius: 8px;
          flex-shrink: 0;
        }

        .seller-stats {
          background: linear-gradient(135deg, #f8f9ff, #fff8f8);
          border: 1px solid #e3f2fd;
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 25px;
        }

        .stat-item {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;
          font-size: 0.95rem;
        }

        .stat-label {
          color: #6b7280;
        }

        .stat-value {
          font-weight: 600;
          color: ${COLORS.primary};
        }

        .onboarding-button {
          width: 100%;
          padding: 16px 20px;
          border: none;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-decoration: none;
          box-sizing: border-box;
        }

        .onboarding-button.primary {
          background: linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark});
          color: white;
          box-shadow: 0 4px 15px ${COLORS.shadow};
        }

        .onboarding-button.primary:hover:not(:disabled) {
          transform: translateY(-2px);
          background: linear-gradient(135deg, ${COLORS.primaryDark}, #800c19);
          box-shadow: 0 8px 25px ${COLORS.shadow};
        }

        .onboarding-button.secondary {
          background: #f5f5f5;
          color: #1f2937;
          border: 2px solid #e5e7eb;
        }

        .onboarding-button.secondary:hover:not(:disabled) {
          background: #eee;
          border-color: ${COLORS.primary};
          color: ${COLORS.primary};
        }

        .onboarding-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .button-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        .button-icon {
          font-size: 1.2rem;
        }

        .pending-actions {
          text-align: center;
        }

        .error-message {
          background: #fee;
          border: 1px solid #fcc;
          border-radius: 10px;
          padding: 15px;
          margin-top: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: #c33;
          font-weight: 500;
        }

        .error-icon {
          font-size: 1.2rem;
          flex-shrink: 0;
        }

        @keyframes gentle-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .seller-onboarding {
            margin: 20px;
            padding: 25px 20px;
          }
          
          .status-header h2 {
            font-size: 1.5rem;
          }
          
          .status-description {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
}

export default SellerOnboarding;