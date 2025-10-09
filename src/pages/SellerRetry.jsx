// src/pages/SellerRetry.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

function SellerRetry() {
  const navigate = useNavigate();

  const handleRetry = () => {
    navigate('/profile');
  };

  return (
    <div className="seller-retry-page">
      <div className="retry-container">
        <div className="retry-content">
          <span className="retry-icon">🔄</span>
          <h2>Setup Needs to Continue</h2>
          <p>
            It looks like you need to complete your seller account setup. 
            Don't worry - you can continue where you left off.
          </p>
          <div className="retry-info">
            <div className="info-item">
              <span className="info-icon">💡</span>
              <span>Your progress has been saved</span>
            </div>
            <div className="info-item">
              <span className="info-icon">🔒</span>
              <span>Setup is secure with Stripe</span>
            </div>
            <div className="info-item">
              <span className="info-icon">⚡</span>
              <span>Takes just a few minutes</span>
            </div>
          </div>
          <button 
            onClick={handleRetry}
            className="continue-button"
          >
            <span className="button-icon">🚀</span>
            Continue Setup
          </button>
        </div>
      </div>

      <style jsx>{`
        .seller-retry-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #f59e0b, #d97706);
          padding: 20px;
        }

        .retry-container {
          background: white;
          border-radius: 20px;
          padding: 40px;
          max-width: 500px;
          width: 100%;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }

        .retry-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .retry-icon {
          font-size: 4rem;
          animation: spin-gentle 3s ease-in-out infinite;
        }

        .retry-content h2 {
          color: var(--text-primary);
          font-size: 1.8rem;
          font-weight: 700;
          margin: 0;
        }

        .retry-content p {
          color: var(--text-secondary);
          font-size: 1.1rem;
          line-height: 1.6;
          margin: 0;
        }

        .retry-info {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin: 20px 0;
          padding: 20px;
          background: linear-gradient(135deg, #fff7ed, #fef3c7);
          border-radius: 12px;
          border: 1px solid #fed7aa;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--text-primary);
          font-weight: 500;
        }

        .info-icon {
          font-size: 1.3rem;
          width: 24px;
          text-align: center;
        }

        .continue-button {
          padding: 16px 32px;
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
          gap: 10px;
          box-shadow: 0 4px 15px rgba(206, 17, 38, 0.3);
        }

        .continue-button:hover {
          background: linear-gradient(135deg, var(--isu-dark-red), #8b0000);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(206, 17, 38, 0.4);
        }

        .button-icon {
          font-size: 1.2rem;
        }

        @keyframes spin-gentle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(90deg); }
          50% { transform: rotate(180deg); }
          75% { transform: rotate(270deg); }
        }

        @media (max-width: 768px) {
          .retry-container {
            padding: 30px 20px;
            margin: 20px;
          }
          
          .retry-content h2 {
            font-size: 1.5rem;
          }
          
          .retry-content p {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  );
}

export default SellerRetry;