import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from '../services/firebase';
import { doc, getDoc, collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { Link } from 'react-router-dom';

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
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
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
        <h1>💰 Seller Dashboard</h1>
        <div style={styles.statusBadge}>
          <span style={styles.statusDot}></span>
          Active Seller
        </div>
      </div>

      {/* Earnings Overview */}
      <div style={styles.earningsGrid}>
        <div style={styles.earningsCard}>
          <h3>Total Earnings</h3>
          <div style={styles.amount}>{formatCurrency(earnings.total)}</div>
          <div style={styles.subtitle}>All time</div>
        </div>
        
        <div style={styles.earningsCard}>
          <h3>This Month</h3>
          <div style={styles.amount}>{formatCurrency(earnings.thisMonth)}</div>
          <div style={styles.subtitle}>Current month</div>
        </div>
        
        <div style={styles.earningsCard}>
          <h3>Available</h3>
          <div style={styles.amount}>{formatCurrency(earnings.available)}</div>
          <div style={styles.subtitle}>Ready for payout</div>
        </div>
        
        <div style={styles.earningsCard}>
          <h3>Pending</h3>
          <div style={styles.amount}>{formatCurrency(earnings.pending)}</div>
          <div style={styles.subtitle}>Processing</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={styles.actionsGrid}>
        <Link to="/add-listing" style={styles.actionCard}>
          <div style={styles.actionIcon}>📝</div>
          <h3>Add New Listing</h3>
          <p>Create a new item to sell</p>
        </Link>
        
        <Link to="/view-my-listings" style={styles.actionCard}>
          <div style={styles.actionIcon}>📋</div>
          <h3>My Listings</h3>
          <p>Manage your active listings</p>
        </Link>
        
        <Link to="/transactions" style={styles.actionCard}>
          <div style={styles.actionIcon}>💳</div>
          <h3>All Transactions</h3>
          <p>View complete sales history</p>
        </Link>
        
        <div style={styles.actionCard} onClick={() => window.open('https://dashboard.stripe.com/express', '_blank')}>
          <div style={styles.actionIcon}>⚙️</div>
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
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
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
  
  earningsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  
  earningsCard: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '30px',
    borderRadius: '15px',
    textAlign: 'center',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    transform: 'translateY(0)',
    transition: 'transform 0.3s ease',
  },
  
  amount: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    margin: '10px 0',
  },
  
  subtitle: {
    opacity: 0.9,
    fontSize: '14px',
  },
  
  actionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  
  actionCard: {
    background: 'white',
    border: '2px solid #f0f0f0',
    borderRadius: '15px',
    padding: '30px',
    textAlign: 'center',
    textDecoration: 'none',
    color: '#333',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  
  actionIcon: {
    fontSize: '2.5rem',
    marginBottom: '15px',
  },
  
  salesSection: {
    marginBottom: '40px',
  },
  
  salesList: {
    background: 'white',
    borderRadius: '15px',
    border: '2px solid #f0f0f0',
    overflow: 'hidden',
  },
  
  saleItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px',
    borderBottom: '1px solid #f0f0f0',
  },
  
  saleInfo: {
    flex: 1,
  },
  
  itemName: {
    fontWeight: 'bold',
    marginBottom: '5px',
  },
  
  saleDate: {
    color: '#666',
    fontSize: '14px',
  },
  
  saleAmount: {
    fontWeight: 'bold',
    fontSize: '1.2rem',
    color: 'var(--isu-red, #CE1126)',
  },
  
  noSales: {
    textAlign: 'center',
    padding: '60px 20px',
    background: 'white',
    borderRadius: '15px',
    border: '2px solid #f0f0f0',
  },
  
  createListingButton: {
    display: 'inline-block',
    background: 'var(--isu-red, #CE1126)',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '25px',
    textDecoration: 'none',
    fontWeight: 'bold',
    marginTop: '15px',
    transition: 'background 0.3s ease',
  },
  
  infoCard: {
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    color: 'white',
    padding: '30px',
    borderRadius: '15px',
    marginBottom: '20px',
  },
  
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginTop: '20px',
  },
  
  infoItem: {
    textAlign: 'center',
  },
  
  notActiveCard: {
    background: 'white',
    padding: '60px',
    borderRadius: '15px',
    textAlign: 'center',
    border: '2px solid #f0f0f0',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  
  setupButton: {
    display: 'inline-block',
    background: 'var(--isu-red, #CE1126)',
    color: 'white',
    padding: '15px 30px',
    borderRadius: '25px',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    marginTop: '20px',
    transition: 'background 0.3s ease',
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
  
  .seller-dashboard .actionCard:hover {
    transform: translateY(-5px);
    border-color: var(--isu-red, #CE1126);
    box-shadow: 0 15px 35px rgba(0,0,0,0.1);
  }
  
  .seller-dashboard .earningsCard:hover {
    transform: translateY(-5px);
  }
  
  .seller-dashboard .setupButton:hover,
  .seller-dashboard .createListingButton:hover {
    background: #a00f20;
  }
`;
document.head.appendChild(styleSheet);

export default SellerDashboard;