// src/pages/Transactions/TransactionFilters.jsx
import React from 'react';
import { transactionStyles } from './styles';

const TransactionFilters = ({ filter, setFilter }) => {
  const filters = [
    { key: 'all', label: 'All Transactions', icon: '📊' },
    { key: 'purchases', label: 'My Purchases', icon: '🛒' },
    { key: 'sales', label: 'My Sales', icon: '💳' }
  ];

  return (
    <div style={transactionStyles.filters}>
      {filters.map(({ key, label, icon }) => (
        <button 
          key={key}
          onClick={() => setFilter(key)}
          style={{
            ...transactionStyles.filterButton,
            ...(filter === key ? transactionStyles.filterButtonActive : {})
          }}
        >
          <span style={transactionStyles.filterIcon}>{icon}</span>
          {label}
        </button>
      ))}
    </div>
  );
};

export default TransactionFilters;