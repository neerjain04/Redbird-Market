import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../../services/firebase';
import { doc, getDoc, collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { LOADING_STYLES } from '../../constants';
import SellerSetup from './SellerSetup';
import DashboardContainer from './DashboardContainer';

const SellerDashboard = () => {
  const [user] = useAuthState(auth);
  const [sellerData, setSellerData] = useState(null);
  const [earnings, setEarnings] = useState({
    total: 0,
    thisMonth: 0,
    pending: 0,
    available: 0
  });
  const [recentSales, setRecentSales] = useState([]);
  const [activeListings, setActiveListings] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSellerData = async () => {
      if (!user) return;

      try {
        // Get seller profile
        const sellerDoc = await getDoc(doc(db, 'sellerProfiles', user.uid));
        if (sellerDoc.exists()) {
          setSellerData(sellerDoc.data());
        }

        // Get seller's transactions
        const transactionsQuery = query(
          collection(db, 'transactions'),
          where('sellerId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const transactionsSnapshot = await getDocs(transactionsQuery);
        
        let totalEarnings = 0;
        let pendingEarnings = 0;
        let availableEarnings = 0;
        const salesData = [];

        transactionsSnapshot.forEach((doc) => {
          const transaction = { id: doc.id, ...doc.data() };
          const amount = transaction.sellerAmount || 0;
          
          totalEarnings += amount;
          
          if (transaction.status === 'completed') {
            availableEarnings += amount;
          } else {
            pendingEarnings += amount;
          }
          
          if (salesData.length < 5) {
            salesData.push(transaction);
          }
        });

        // Get active listings count
        const listingsQuery = query(
          collection(db, 'listings'),
          where('sellerId', '==', user.uid),
          where('status', '==', 'active')
        );
        const listingsSnapshot = await getDocs(listingsQuery);
        setActiveListings(listingsSnapshot.size);

        setEarnings({
          total: totalEarnings,
          pending: pendingEarnings,
          available: availableEarnings,
          thisMonth: 0 // Calculate this month if needed
        });
        setRecentSales(salesData);
      } catch (error) {
        console.error('Error fetching seller data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSellerData();
  }, [user]);

  if (loading) {
    return (
      <div style={LOADING_STYLES.container}>
        <div style={LOADING_STYLES.spinner}></div>
        <p>Loading seller dashboard...</p>
      </div>
    );
  }

  if (!sellerData || sellerData.stripeAccountStatus !== 'active') {
    return <SellerSetup />;
  }

  return (
    <DashboardContainer 
      availableBalance={earnings.available}
      pendingBalance={earnings.pending}
      totalSales={earnings.total}
      activeListings={activeListings}
      recentSales={recentSales}
    />
  );
};

export default SellerDashboard;