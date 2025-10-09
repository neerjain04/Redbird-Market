// src/pages/SellerSuccess.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { auth, db } from '../services/firebase';
import { doc, updateDoc } from 'firebase/firestore';

function SellerSuccess() {
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Verify the seller account setup was completed
    verifySellerSetup();
  }, [user, navigate]);

  const verifySellerSetup = async () => {
    try {
      // In a real implementation, you'd call a Firebase Function
      // to verify the Connect account status with Stripe
      
      // For now, we'll simulate the verification
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Update user status to active seller
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        sellerStatus: 'active',
        sellerOnboardingCompleted: new Date(),
      });

      setStatus('success');
      
      // Redirect to add listing page after showing success
      setTimeout(() => {
        navigate('/add-listing');
      }, 3000);

    } catch (err) {
      console.error('Error verifying seller setup:', err);
      setError(err.message || 'Failed to verify seller setup');
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    switch (status) {
      case 'verifying':
        return (
          <div className="status-content">
            <div className="loading-spinner"></div>
            <h2>Verifying Your Seller Account...</h2>
            <p>Please wait while we confirm your setup with Stripe.</p>
          </div>
        );

      case 'success':
        return (
          <div className="status-content success">
            <div className="success-animation">
              <span className="success-icon">🎉</span>
            </div>
            <h2>Welcome to RedBird Market!</h2>
            <p>Your seller account is now active. You can start listing items and receiving payments.</p>
            <div className="success-features">
              <div className="feature-item">
                <span className="feature-icon">💰</span>
                <span>Direct bank deposits</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📊</span>
                <span>Sales dashboard</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🔒</span>
                <span>Secure payments</span>
              </div>
            </div>
            <div className="redirect-notice">
              <span className="redirect-icon">🚀</span>
              <span>Redirecting to create your first listing...</span>
            </div>
          </div>
        );

      case 'error':
        return (
          <div className="status-content error">
            <span className="error-icon">❌</span>
            <h2>Setup Verification Failed</h2>
            <p>There was an issue verifying your seller account setup.</p>
            {error && <p className="error-detail">{error}</p>}
            <button 
              onClick={() => navigate('/profile')}
              className="retry-button"
            >
              Go to Profile
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="seller-success-page">
      <div className="success-container">
        {renderContent()}
      </div>

      <style jsx>{`
        .seller-success-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--isu-red), var(--isu-dark-red));
          padding: 20px;
        }

        .success-container {
          background: white;
          border-radius: 20px;
          padding: 40px;
          max-width: 500px;
          width: 100%;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }

        .status-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .loading-spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #f3f4f6;
          border-top: 4px solid var(--isu-red);
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        .status-content h2 {
          color: var(--text-primary);
          font-size: 1.8rem;
          font-weight: 700;
          margin: 0;
        }

        .status-content p {
          color: var(--text-secondary);
          font-size: 1.1rem;
          line-height: 1.6;
          margin: 0;
        }

        .success-animation {
          margin-bottom: 10px;
        }

        .success-icon {
          font-size: 4rem;
          animation: celebrate 1s ease-in-out infinite;
        }

        .success-features {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin: 20px 0;
          padding: 20px;
          background: linear-gradient(135deg, #f8f9ff, #fff8f8);
          border-radius: 12px;
          border: 1px solid #e3f2fd;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text-primary);
          font-weight: 500;
        }

        .feature-icon {
          font-size: 1.3rem;
          width: 24px;
          text-align: center;
        }

        .redirect-notice {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: var(--text-secondary);
          font-size: 0.95rem;
          margin-top: 20px;
          padding: 15px;
          background: #f0f9ff;
          border-radius: 10px;
          border: 1px solid #bfdbfe;
        }

        .redirect-icon {
          font-size: 1.2rem;
          animation: rocket-launch 2s ease-in-out infinite;
        }

        .error-icon {
          font-size: 3rem;
          color: #ef4444;
          margin-bottom: 10px;
        }

        .error-detail {
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 8px;
          padding: 12px;
          color: #dc2626;
          font-size: 0.9rem;
          margin: 10px 0;
        }

        .retry-button {
          padding: 12px 24px;
          background: var(--isu-red);
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .retry-button:hover {
          background: var(--isu-dark-red);
          transform: translateY(-1px);
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes celebrate {
          0%, 100% { transform: rotate(-5deg) scale(1); }
          50% { transform: rotate(5deg) scale(1.1); }
        }

        @keyframes rocket-launch {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        @media (max-width: 768px) {
          .success-container {
            padding: 30px 20px;
            margin: 20px;
          }
          
          .status-content h2 {
            font-size: 1.5rem;
          }
          
          .status-content p {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
}

export default SellerSuccess;