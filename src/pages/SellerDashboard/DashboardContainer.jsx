// src/components/SellerDashboard/DashboardContainer.jsx
import React from 'react';
import { PAGE_STYLES } from '../../constants';
import EarningsOverview from './EarningsOverview';
import QuickActions from './QuickActions';
import RecentSales from './RecentSales';
import { dashboardStyles } from './styles';

const DashboardContainer = ({ 
  availableBalance, 
  pendingBalance, 
  totalSales, 
  activeListings, 
  recentSales 
}) => {
  return (
    <div style={PAGE_STYLES.container}>
      <div style={dashboardStyles.header}>
        <h1 style={dashboardStyles.title}>Seller Dashboard</h1>
        <p style={dashboardStyles.subtitle}>
          Welcome back! Here's an overview of your selling activity on RedBird Market.
        </p>
      </div>

      <EarningsOverview 
        availableBalance={availableBalance}
        pendingBalance={pendingBalance}
        totalSales={totalSales}
        activeListings={activeListings}
      />

      <QuickActions />

      <RecentSales sales={recentSales} />
    </div>
  );
};

export default DashboardContainer;