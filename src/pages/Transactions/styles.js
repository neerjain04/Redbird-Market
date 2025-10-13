// src/pages/Transactions/styles.js
import { COLORS } from '../../constants';

export const transactionStyles = {
  // Container styles
  container: {
    maxWidth: '900px',
    margin: '40px auto',
    padding: '24px',
    minHeight: '70vh'
  },

  // Header styles
  header: {
    textAlign: 'center',
    marginBottom: '40px',
    padding: '30px',
    background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
    borderRadius: '20px',
    color: 'white'
  },

  headerContent: {
    maxWidth: '600px',
    margin: '0 auto'
  },

  title: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '15px',
    fontSize: '2.2rem',
    fontWeight: 'bold',
    marginBottom: '10px'
  },

  subtitle: {
    fontSize: '1.1rem',
    opacity: '0.9',
    lineHeight: '1.5',
    margin: 0
  },

  // Filter styles
  filters: {
    display: 'flex',
    justify: 'center',
    gap: '12px',
    marginBottom: '30px',
    flexWrap: 'wrap'
  },

  filterButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 24px',
    border: `2px solid ${COLORS.primary}`,
    backgroundColor: 'white',
    color: COLORS.primary,
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.3s ease',
    outline: 'none'
  },

  filterButtonActive: {
    backgroundColor: COLORS.primary,
    color: 'white',
    transform: 'scale(1.05)',
    boxShadow: `0 4px 12px ${COLORS.primary}40`
  },

  // Loading and empty states
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '80px 20px',
    textAlign: 'center'
  },

  loadingSpinner: {
    width: '50px',
    height: '50px',
    border: `4px solid ${COLORS.grayLight}`,
    borderTop: `4px solid ${COLORS.primary}`,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginBottom: '20px'
  },

  noTransactions: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '60px 20px',
    textAlign: 'center',
    color: COLORS.text.muted
  },

  // Transaction card styles
  transactionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },

  transactionCard: {
    backgroundColor: 'white',
    border: `1px solid ${COLORS.grayLight}`,
    borderRadius: '16px',
    padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease'
  },

  transactionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  },

  transactionType: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },

  typeIcon: {
    fontSize: '1.5rem'
  },

  typeText: {
    fontWeight: '600',
    fontSize: '1.1rem',
    color: COLORS.text.primary
  },

  statusBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: '500',
    color: 'white'
  },

  transactionDetails: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '20px',
    marginBottom: '16px'
  },

  itemInfo: {
    flex: '1'
  },

  itemTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: COLORS.text.primary,
    marginBottom: '8px',
    lineHeight: '1.4'
  },

  otherParty: {
    fontSize: '0.95rem',
    color: COLORS.text.muted
  },

  partyName: {
    fontWeight: '500',
    color: COLORS.primary
  },

  amountInfo: {
    textAlign: 'right',
    minWidth: '120px'
  },

  totalAmount: {
    fontSize: '1.4rem',
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: '8px'
  },

  amountBreakdown: {
    fontSize: '0.8rem',
    color: COLORS.text.muted
  },

  breakdownItem: {
    marginBottom: '2px'
  },

  commissionFee: {
    color: COLORS.primary,
    fontWeight: '500'
  },

  noFees: {
    color: COLORS.accent,
    fontWeight: '500'
  },

  transactionFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '12px',
    borderTop: `1px solid ${COLORS.grayLight}`,
    fontSize: '0.9rem',
    color: COLORS.text.muted
  },

  transactionDate: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px'
  },

  dateIcon: {
    fontSize: '1rem'
  },

  transactionId: {
    fontFamily: 'monospace',
    fontSize: '0.85rem'
  },

  // No user state
  noUser: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '80px 20px',
    textAlign: 'center'
  },

  noUserIcon: {
    fontSize: '4rem',
    marginBottom: '20px'
  }
};

// Status colors function
export const getStatusColor = (status) => {
  const colors = {
    'completed': '#10B981',
    'pending': '#F59E0B', 
    'failed': '#EF4444',
    'processing': '#3B82F6',
    'cancelled': '#6B7280'
  };
  return colors[status] || colors.pending;
};

export const getStatusIcon = (status) => {
  const icons = {
    'completed': '✅',
    'pending': '⏳',
    'failed': '❌', 
    'processing': '🔄',
    'cancelled': '🚫'
  };
  return icons[status] || '⏳';
};