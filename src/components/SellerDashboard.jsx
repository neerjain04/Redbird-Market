import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../services/firebase';
import { doc, getDoc, collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { LOADING_STYLES } from '../constants';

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
        const transactions = transactionsSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // Calculate earnings
        const now = new Date();
        const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        
        let totalEarnings = 0;
        let thisMonthEarnings = 0;
        let pendingEarnings = 0;
        let availableEarnings = 0;

        transactions.forEach(transaction => {
          const amount = transaction.sellerAmount || 0;
          totalEarnings += amount;
          
          const transactionDate = transaction.createdAt?.toDate();
          if (transactionDate && transactionDate >= thisMonthStart) {
            thisMonthEarnings += amount;
          }

          // Simulate pending vs available (in real app, this would come from Stripe)
          const daysSinceTransaction = (now - transactionDate) / (1000 * 60 * 60 * 24);
          if (daysSinceTransaction < 2) {
            pendingEarnings += amount;
          } else {
            availableEarnings += amount;
          }
        });

        setEarnings({
          total: totalEarnings,
          thisMonth: thisMonthEarnings,
          pending: pendingEarnings,
          available: availableEarnings
        });

        setRecentSales(transactions.slice(0, 5));
      } catch (error) {
        console.error('Error fetching seller data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSellerData();
  }, [user]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount / 100);
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    return timestamp.toDate().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div style={LOADING_STYLES.container}>
        <div style={LOADING_STYLES.spinner}></div>
        <p>Loading seller dashboard...</p>
      </div>
    );
  }

  if (!sellerData || sellerData.stripeAccountStatus !== 'active') {
    return (
      <div style={styles.container}>
        <div style={styles.notActiveCard}>
          <h2>🚀 Complete Seller Setup</h2>
          <p>You need to complete your seller account setup to access the dashboard.</p>
          <Link to="/seller-onboarding" style={styles.setupButton}>
            Complete Setup
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Seller Dashboard</h1>
        <div style={styles.statusBadge}>
          <span style={styles.statusDot}></span>
          Active Seller
        </div>
      </div>

      <div style={styles.grid}>
        <div style={{...styles.card, ...styles.earningsCard}}>
          <h3>Total Earnings</h3>
          <div style={styles.amount}>{formatCurrency(earnings.total)}</div>
          <div>All time</div>
        </div>
        <div style={{...styles.card, ...styles.earningsCard}}>
          <h3>This Month</h3>
          <div style={styles.amount}>{formatCurrency(earnings.thisMonth)}</div>
          <div>Current month</div>
        </div>
        <div style={{...styles.card, ...styles.earningsCard}}>
          <h3>Available</h3>
          <div style={styles.amount}>{formatCurrency(earnings.available)}</div>
          <div>Ready for payout</div>
        </div>
        <div style={{...styles.card, ...styles.earningsCard}}>
          <h3>Pending</h3>
          <div style={styles.amount}>{formatCurrency(earnings.pending)}</div>
          <div>Processing</div>
        </div>
      </div>

      <div style={styles.grid}>
        <Link to="/add-listing" style={{...styles.card, textDecoration: 'none', color: '#333'}}>
          <div style={{fontSize: '2.5rem', marginBottom: '15px'}}>📝</div>
          <h3>Add New Listing</h3>
          <p>Create a new item to sell</p>
        </Link>
        <Link to="/view-my-listings" style={{...styles.card, textDecoration: 'none', color: '#333'}}>
          <div style={{fontSize: '2.5rem', marginBottom: '15px'}}>📋</div>
          <h3>My Listings</h3>
          <p>Manage your active listings</p>
        </Link>
        <Link to="/transactions" style={{...styles.card, textDecoration: 'none', color: '#333'}}>
          <div style={{
            width: '48px',
            height: '48px',
            backgroundColor: '#f0f0f0',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '15px',
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#666'
          }}>₹</div>
          <h3>All Transactions</h3>
          <p>View complete sales history</p>
        </Link>
        <div style={{...styles.card, cursor: 'pointer'}} onClick={() => window.open('https://dashboard.stripe.com/express', '_blank')}>
          <div style={{
            width: '48px',
            height: '48px',
            backgroundColor: '#f0f0f0',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '15px',
            fontSize: '18px',
            fontWeight: 'bold',
            color: '#666'
          }}>⚙</div>
          <h3>Stripe Dashboard</h3>
          <p>Manage payouts & settings</p>
        </div>
      </div>

      {/* Recent Sales */}
      <div style={styles.salesSection}>
        <h2>📊 Recent Sales</h2>
        {recentSales.length > 0 ? (
          <div style={styles.salesList}>
            {recentSales.map((sale) => (
              <div key={sale.id} style={styles.saleItem}>
                <div style={styles.saleInfo}>
                  <div style={styles.itemName}>{sale.itemName}</div>
                  <div style={styles.saleDate}>{formatDate(sale.createdAt)}</div>
                </div>
                <div style={styles.saleAmount}>
                  {formatCurrency(sale.sellerAmount)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={styles.noSales}>
            <p>No sales yet. Start by creating your first listing!</p>
            <Link to="/add-listing" style={styles.createListingButton}>
              Create First Listing
            </Link>
          </div>
        )}
      </div>

      {/* Platform Info */}
      <div style={styles.infoCard}>
        <h3>💡 How RedBird Market Works</h3>
        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <strong>5% Platform Fee</strong>
            <p>We keep 5% to maintain the platform</p>
          </div>
          <div style={styles.infoItem}>
            <strong>Automatic Payouts</strong>
            <p>Earnings deposited to your bank automatically</p>
          </div>
          <div style={styles.infoItem}>
            <strong>Secure Payments</strong>
            <p>All transactions protected by Stripe</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    borderBottom: '2px solid #f0f0f0',
    paddingBottom: '20px',
  },
  statusBadge: {
    display: 'flex',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #10b981, #059669)',
    color: 'white',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600',
  },
  statusDot: {
    width: '8px',
    height: '8px',
    backgroundColor: 'white',
    borderRadius: '50%',
    marginRight: '8px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  card: {
    background: 'white',
    border: '2px solid #f0f0f0',
    borderRadius: '15px',
    padding: '30px',
    textAlign: 'center',
  },
  earningsCard: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
  },
  amount: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    margin: '10px 0',
  },
  notActiveCard: {
    padding: '60px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
};



export default SellerDashboard;