// src/pages/SellerDashboard/RecentSales.jsx
import React from 'react';
import { dashboardStyles } from './styles';

const RecentSales = ({ sales = [] }) => {
  if (sales.length === 0) {
    return (
      <div style={dashboardStyles.salesSection}>
        <h2 style={dashboardStyles.sectionTitle}>Recent Sales</h2>
        <div style={dashboardStyles.noSalesContainer}>
          <div style={dashboardStyles.noSalesIcon}>📦</div>
          <h3 style={dashboardStyles.noSalesTitle}>No Sales Yet</h3>
          <p style={dashboardStyles.noSalesText}>
            Your recent sales will appear here once you start selling items to fellow Redbirds.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={dashboardStyles.salesSection}>
      <h2 style={dashboardStyles.sectionTitle}>Recent Sales</h2>
      <div style={dashboardStyles.salesList}>
        {sales.map((sale) => (
          <div key={sale.id} style={dashboardStyles.saleItem}>
            <div style={dashboardStyles.saleInfo}>
              <div style={dashboardStyles.saleTitle}>{sale.listingTitle}</div>
              <div style={dashboardStyles.saleDate}>
                {new Date(sale.purchasedAt).toLocaleDateString()}
              </div>
            </div>
            <div style={dashboardStyles.saleAmount}>${sale.amount.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentSales;