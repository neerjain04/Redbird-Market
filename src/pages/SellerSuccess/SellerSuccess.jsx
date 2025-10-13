// src/pages/SellerSuccess/SellerSuccess.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { auth, db } from '../../services/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { sellerSuccessStyles, sellerSuccessAnimations } from './styles';
import StatusRenderer from './StatusRenderer';

const SellerSuccess = () => {
  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Verify the seller account setup was completed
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
      }
    };

    verifySellerSetup();
  }, [user, navigate]);

  return (
    <div style={sellerSuccessStyles.page}>
      <div style={sellerSuccessStyles.container}>
        <StatusRenderer status={status} error={error} />
      </div>
      
      <style jsx>{sellerSuccessAnimations}</style>
    </div>
  );
};

export default SellerSuccess;