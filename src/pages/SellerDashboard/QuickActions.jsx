// src/components/SellerDashboard/QuickActions.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { dashboardStyles } from './styles';

const QuickActions = () => {
  const quickActions = [
    {
      title: 'Add New Listing',
      description: 'Post a new item for sale',
      icon: '➕',
      link: '/add-listing',
      color: '#CE1126'
    },
    {
      title: 'View My Listings',
      description: 'Manage your active listings',
      icon: '📝',
      link: '/my-listings',
      color: '#F9D016'
    },
    {
      title: 'View Messages',
      description: 'Check buyer inquiries',
      icon: '💬',
      link: '/messages',
      color: '#CE1126'
    },
    {
      title: 'Transaction History',
      description: 'View all your sales',
      icon: '📊',
      link: '/transactions',
      color: '#F9D016'
    }
  ];

  return (
    <div style={dashboardStyles.actionsSection}>
      <h2 style={dashboardStyles.sectionTitle}>Quick Actions</h2>
      <div style={dashboardStyles.actionsGrid}>
        {quickActions.map((action, index) => (
          <Link 
            key={index}
            to={action.link} 
            style={{
              ...dashboardStyles.actionCard,
              borderLeft: `4px solid ${action.color}`
            }}
          >
            <div style={dashboardStyles.actionIcon}>{action.icon}</div>
            <div>
              <div style={dashboardStyles.actionTitle}>{action.title}</div>
              <div style={dashboardStyles.actionDescription}>{action.description}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;