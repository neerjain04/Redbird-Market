// src/pages/Transactions.jsx
import React, { useEffect, useState } from 'react';
import { auth, db } from '../services/firebase';
import { collection, query, where, orderBy, getDocs, doc, getDoc } from 'firebase/firestore';
import { PAYMENT_STATUS, centsToDollars } from '../services/stripe';

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'purchases', 'sales'
  const user = auth.currentUser;

  useEffect(() => {
    const fetchTransactions = async () => {
      if (!user) return;

      try {
        // Fetch transactions where user is buyer
        const buyerQuery = query(
          collection(db, 'transactions'),
          where('buyerId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );

        // Fetch transactions where user is seller
        const sellerQuery = query(
          collection(db, 'transactions'),
          where('sellerId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );

        const [buyerSnap, sellerSnap] = await Promise.all([
          getDocs(buyerQuery),
          getDocs(sellerQuery)
        ]);

        const buyerTransactions = buyerSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          type: 'purchase'
        }));

        const sellerTransactions = sellerSnap.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          type: 'sale'
        }));

        // Combine and sort by date
        const allTransactions = [...buyerTransactions, ...sellerTransactions]
          .sort((a, b) => {
            const dateA = a.createdAt?.toDate() || new Date(0);
            const dateB = b.createdAt?.toDate() || new Date(0);
            return dateB - dateA;
          });

        // Fetch additional user details for each transaction
        const enrichedTransactions = await Promise.all(
          allTransactions.map(async (transaction) => {
            try {
              // Get other party's details
              const otherUserId = transaction.type === 'purchase' 
                ? transaction.sellerId 
                : transaction.buyerId;
              
              const userDoc = await getDoc(doc(db, 'users', otherUserId));
              const otherUser = userDoc.exists() ? userDoc.data() : null;

              return {
                ...transaction,
                otherUser
              };
            } catch (error) {
              console.error('Error fetching user details:', error);
              return transaction;
            }
          })
        );

        setTransactions(enrichedTransactions);
      } catch (error) {
        console.error('Error fetching transactions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [user]);

  const filteredTransactions = transactions.filter(transaction => {
    if (filter === 'purchases') return transaction.type === 'purchase';
    if (filter === 'sales') return transaction.type === 'sale';
    return true;
  });

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown date';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case PAYMENT_STATUS.SUCCEEDED: return '✅';
      case PAYMENT_STATUS.PENDING: return '⏳';
      case PAYMENT_STATUS.PROCESSING: return '🔄';
      case PAYMENT_STATUS.FAILED: return '❌';
      case PAYMENT_STATUS.REFUNDED: return '↩️';
      default: return '❓';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case PAYMENT_STATUS.SUCCEEDED: return '#4caf50';
      case PAYMENT_STATUS.PENDING: return '#ff9800';
      case PAYMENT_STATUS.PROCESSING: return '#2196f3';
      case PAYMENT_STATUS.FAILED: return '#f44336';
      case PAYMENT_STATUS.REFUNDED: return '#9c27b0';
      default: return '#666';
    }
  };

  if (!user) {
    return (
      <div className="transactions-container">
        <div className="no-user">
          <span className="no-user-icon">🔐</span>
          <h2>Please log in to view your transactions</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="transactions-container">
      <div className="transactions-header">
        <div className="header-content">
          <h1 className="transactions-title">
            <span className="title-icon">💰</span>
            Transaction History
          </h1>
          <p className="transactions-subtitle">
            View your purchase and sales history on RedBird Market
          </p>
        </div>
      </div>

      <div className="transactions-filters">
        <button 
          onClick={() => setFilter('all')}
          className={`filter-button ${filter === 'all' ? 'active' : ''}`}
        >
          <span className="filter-icon">📊</span>
          All Transactions
        </button>
        <button 
          onClick={() => setFilter('purchases')}
          className={`filter-button ${filter === 'purchases' ? 'active' : ''}`}
        >
          <span className="filter-icon">🛒</span>
          My Purchases
        </button>
        <button 
          onClick={() => setFilter('sales')}
          className={`filter-button ${filter === 'sales' ? 'active' : ''}`}
        >
          <span className="filter-icon">💳</span>
          My Sales
        </button>
      </div>

      <div className="transactions-content">
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading your transactions...</p>
          </div>
        ) : filteredTransactions.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">
              {filter === 'purchases' ? '🛒' : filter === 'sales' ? '💳' : '📝'}
            </span>
            <h3>No transactions found</h3>
            <p>
              {filter === 'purchases' 
                ? "You haven't made any purchases yet" 
                : filter === 'sales' 
                ? "You haven't made any sales yet"
                : "No transaction history available"}
            </p>
          </div>
        ) : (
          <div className="transactions-list">
            {filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="transaction-card">
                <div className="transaction-header">
                  <div className="transaction-type">
                    <span className="type-icon">
                      {transaction.type === 'purchase' ? '🛒' : '💳'}
                    </span>
                    <span className="type-text">
                      {transaction.type === 'purchase' ? 'Purchase' : 'Sale'}
                    </span>
                  </div>
                  <div className="transaction-status">
                    <span 
                      className="status-badge"
                      style={{ 
                        backgroundColor: getStatusColor(transaction.status),
                        color: 'white'
                      }}
                    >
                      {getStatusIcon(transaction.status)}
                      {transaction.status}
                    </span>
                  </div>
                </div>

                <div className="transaction-details">
                  <div className="item-info">
                    <h3 className="item-title">{transaction.listingTitle}</h3>
                    <div className="other-party">
                      {transaction.type === 'purchase' ? 'Seller: ' : 'Buyer: '}
                      <span className="party-name">
                        {transaction.otherUser?.name || 'Unknown User'}
                      </span>
                    </div>
                  </div>

                  <div className="amount-info">
                    <div className="total-amount">
                      ${transaction.totalAmount?.toFixed(2) || '0.00'}
                    </div>
                    <div className="amount-breakdown">
                      <div className="breakdown-item">
                        Item: ${transaction.amount?.toFixed(2) || '0.00'}
                      </div>
                      {transaction.serviceFee > 0 && (
                        <div className="breakdown-item">
                          Service: ${transaction.serviceFee?.toFixed(2) || '0.00'}
                        </div>
                      )}
                      {transaction.stripeFee > 0 && (
                        <div className="breakdown-item">
                          Processing: ${transaction.stripeFee?.toFixed(2) || '0.00'}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="transaction-footer">
                  <div className="transaction-date">
                    <span className="date-icon">📅</span>
                    {formatDate(transaction.createdAt)}
                  </div>
                  <div className="transaction-id">
                    ID: {transaction.id.slice(0, 8)}...
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .transactions-container {
          max-width: 900px;
          margin: 40px auto;
          padding: 24px;
          min-height: 70vh;
        }

        .transactions-header {
          text-align: center;
          margin-bottom: 40px;
          padding: 30px;
          background: linear-gradient(135deg, var(--isu-red), var(--isu-dark-red));
          border-radius: 20px;
          color: white;
        }

        .header-content {
          max-width: 600px;
          margin: 0 auto;
        }

        .transactions-title {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          font-size: 2.2rem;
          font-weight: 700;
          margin: 0 0 15px 0;
        }

        .title-icon {
          font-size: 2.5rem;
          animation: gentle-bounce 2s ease-in-out infinite;
        }

        .transactions-subtitle {
          font-size: 1.1rem;
          opacity: 0.9;
          margin: 0;
          line-height: 1.5;
        }

        .transactions-filters {
          display: flex;
          gap: 12px;
          margin-bottom: 30px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .filter-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border: 2px solid var(--border-light);
          background: white;
          color: var(--text-secondary);
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .filter-button:hover {
          border-color: var(--isu-red);
          color: var(--isu-red);
          transform: translateY(-1px);
        }

        .filter-button.active {
          background: var(--isu-red);
          border-color: var(--isu-red);
          color: white;
          box-shadow: 0 4px 15px rgba(206, 17, 38, 0.3);
        }

        .filter-icon {
          font-size: 1.1rem;
        }

        .loading-state {
          text-align: center;
          padding: 60px 20px;
          color: var(--text-secondary);
        }

        .loading-spinner {
          width: 40px;
          height: 40px;
          border: 3px solid var(--border-light);
          border-top: 3px solid var(--isu-red);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 20px;
        }

        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: var(--text-secondary);
        }

        .empty-icon {
          font-size: 4rem;
          display: block;
          margin-bottom: 20px;
          opacity: 0.6;
        }

        .empty-state h3 {
          font-size: 1.5rem;
          margin-bottom: 10px;
          color: var(--text-primary);
        }

        .no-user {
          text-align: center;
          padding: 80px 20px;
          color: var(--text-secondary);
        }

        .no-user-icon {
          font-size: 4rem;
          display: block;
          margin-bottom: 20px;
          opacity: 0.6;
        }

        .transactions-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .transaction-card {
          background: white;
          border: 1px solid var(--border-light);
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.05);
          transition: all 0.3s ease;
        }

        .transaction-card:hover {
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
          transform: translateY(-2px);
        }

        .transaction-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--border-light);
        }

        .transaction-type {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .type-icon {
          font-size: 1.3rem;
        }

        .type-text {
          font-weight: 600;
          color: var(--text-primary);
          font-size: 1.1rem;
        }

        .status-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: capitalize;
        }

        .transaction-details {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
          gap: 20px;
        }

        .item-info {
          flex: 1;
        }

        .item-title {
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--text-primary);
          margin: 0 0 8px 0;
        }

        .other-party {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .party-name {
          font-weight: 600;
          color: var(--isu-red);
        }

        .amount-info {
          text-align: right;
        }

        .total-amount {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--isu-red);
          margin-bottom: 4px;
        }

        .amount-breakdown {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .breakdown-item {
          margin-bottom: 2px;
        }

        .transaction-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 12px;
          border-top: 1px solid var(--border-light);
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .transaction-date {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .date-icon {
          font-size: 1rem;
        }

        .transaction-id {
          font-family: monospace;
          font-size: 0.85rem;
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
          .transactions-container {
            padding: 20px 15px;
          }
          
          .transactions-title {
            font-size: 1.8rem;
            flex-direction: column;
            gap: 10px;
          }
          
          .transactions-filters {
            flex-direction: column;
            align-items: center;
          }
          
          .filter-button {
            width: 100%;
            max-width: 250px;
            justify-content: center;
          }
          
          .transaction-details {
            flex-direction: column;
            gap: 12px;
          }
          
          .amount-info {
            text-align: left;
          }
          
          .transaction-footer {
            flex-direction: column;
            gap: 8px;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  );
}

export default Transactions;