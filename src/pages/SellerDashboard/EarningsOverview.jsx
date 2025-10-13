// src/pages/SellerDashboard/EarningsOverview.jsx
import React from 'react';
import { dashboardStyles } from './styles';

const EarningsOverview = ({ 
  availableBalance = 0, 
  pendingBalance = 0, 
  totalSales = 0, 
  activeListings = 0 
}) => {
  return (
    <div style={dashboardStyles.earningsSection}>
      <h2 style={dashboardStyles.sectionTitle}>Earnings Overview</h2>
      <div style={dashboardStyles.earningsGrid}>
        <div style={dashboardStyles.earningsCard}>
          <div style={dashboardStyles.earningsIcon}>💰</div>
          <div>
            <div style={dashboardStyles.earningsAmount}>${availableBalance.toFixed(2)}</div>
            <div style={dashboardStyles.earningsLabel}>Available Balance</div>
          </div>
        </div>
        
        <div style={dashboardStyles.earningsCard}>
          <div style={dashboardStyles.earningsIcon}>⏳</div>
          <div>
            <div style={dashboardStyles.earningsAmount}>${pendingBalance.toFixed(2)}</div>
            <div style={dashboardStyles.earningsLabel}>Pending Balance</div>
          </div>
        </div>
        
        <div style={dashboardStyles.earningsCard}>
          <div style={dashboardStyles.earningsIcon}>📊</div>
          <div>
            <div style={dashboardStyles.earningsAmount}>${totalSales.toFixed(2)}</div>
            <div style={dashboardStyles.earningsLabel}>Total Sales</div>
          </div>
        </div>
        
        <div style={dashboardStyles.earningsCard}>
          <div style={dashboardStyles.earningsIcon}>📝</div>
          <div>
            <div style={dashboardStyles.earningsAmount}>{activeListings}</div>
            <div style={dashboardStyles.earningsLabel}>Active Listings</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningsOverview;