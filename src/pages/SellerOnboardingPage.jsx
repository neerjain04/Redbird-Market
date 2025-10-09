import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../services/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Navigate, useNavigate } from 'react-router-dom';
import SellerOnboarding from '../components/SellerOnboarding';

const SellerOnboardingPage = () => {
  const [user, authLoading] = useAuthState(auth);
  const [sellerStatus, setSellerStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkSellerStatus = async () => {
      if (!user) return;

      try {
        const userRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          const userData = userSnap.data();
          setSellerStatus(userData.sellerStatus || 'not_started');
        }
      } catch (error) {
        console.error('Error checking seller status:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user && !authLoading) {
      checkSellerStatus();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading]);

  const handleSellerOnboardingComplete = () => {
    // Refresh seller status or redirect
    navigate('/seller-dashboard');
  };

  if (authLoading || loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!user || !user.emailVerified) {
    return <Navigate to="/login" />;
  }

  // If already an active seller, redirect to dashboard
  if (sellerStatus === 'active') {
    return <Navigate to="/seller-dashboard" />;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Seller Account Setup</h1>
        <p>Set up your seller account to start earning money on RedBird Market</p>
      </div>
      
      <SellerOnboarding 
        user={user} 
        onComplete={handleSellerOnboardingComplete}
      />
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
    padding: '40px 20px',
  },
  
  header: {
    textAlign: 'center',
    marginBottom: '40px',
    maxWidth: '600px',
    margin: '0 auto 40px auto',
  },
  
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px',
    color: '#666',
  },
  
  spinner: {
    width: '40px',
    height: '40px',
    border: '4px solid #f3f3f3',
    borderTop: '4px solid var(--isu-red, #CE1126)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginBottom: '20px',
  },
};

// Add CSS animation
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(styleSheet);

export default SellerOnboardingPage;