// src/pages/Transactions/TransactionStates.jsx
import React from 'react';
import { transactionStyles } from './styles';

export const LoadingState = () => (
  <div style={transactionStyles.loadingContainer}>
    <div style={transactionStyles.loadingSpinner}></div>
    <h3>Loading your transactions...</h3>
    <p>Please wait while we fetch your transaction history.</p>
  </div>
);

export const EmptyState = ({ filter }) => {
  const getEmptyMessage = () => {
    switch(filter) {
      case 'purchases':
        return {
          icon: '🛒',
          title: 'No Purchases Yet',
          message: 'You haven\'t made any purchases on RedBird Market yet. Browse the marketplace to find great deals!'
        };
      case 'sales':
        return {
          icon: '💳',
          title: 'No Sales Yet', 
          message: 'You haven\'t sold anything yet. List your items to start earning money!'
        };
      default:
        return {
          icon: '📊',
          title: 'No Transactions',
          message: 'You haven\'t made any transactions yet. Start buying or selling on RedBird Market!'
        };
    }
  };

  const { icon, title, message } = getEmptyMessage();

  return (
    <div style={transactionStyles.noTransactions}>
      <span style={{ fontSize: '4rem', marginBottom: '20px' }}>{icon}</span>
      <h3 style={{ marginBottom: '12px' }}>{title}</h3>
      <p style={{ maxWidth: '400px', lineHeight: '1.5' }}>{message}</p>
    </div>
  );
};

export const NoUserState = () => (
  <div style={transactionStyles.container}>
    <div style={transactionStyles.noUser}>
      <span style={transactionStyles.noUserIcon}>🔐</span>
      <h2>Please log in to view your transactions</h2>
    </div>
  </div>
);