// src/pages/NotificationsPage/styles.js
import { COLORS } from '../../constants';

export const notificationsStyles = {
  // Main container
  container: {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '24px'
  },

  // Page title
  title: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: '32px',
    marginBottom: '24px',
    textAlign: 'center'
  },

  // Empty state
  emptyState: {
    color: '#888',
    fontSize: '18px',
    textAlign: 'center'
  },

  // Notification group container
  groupContainer: {
    marginBottom: '18px',
    border: '1.5px solid #e0e0e0',
    borderRadius: '10px',
    background: '#f9f9ff',
    boxShadow: '0 2px 8px #0001',
    position: 'relative',
    padding: '0'
  },

  // Group header (clickable)
  groupHeader: {
    display: 'flex',
    alignItems: 'center',
    padding: '18px',
    cursor: 'pointer'
  },

  // Group content area
  groupContent: {
    flex: 1
  },

  // Group title with count
  groupTitle: {
    fontWeight: '700',
    color: COLORS.primary,
    fontSize: '18px'
  },

  groupCount: {
    color: '#888',
    fontWeight: '400',
    fontSize: '15px'
  },

  // Sender info
  senderInfo: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '2px'
  },

  senderName: {
    fontWeight: 'bold'
  },

  // Group message
  groupMessage: {
    fontSize: '15px',
    color: '#444'
  },

  // Location info
  locationInfo: {
    fontSize: '14px',
    color: '#888',
    marginTop: '2px'
  },

  locationLabel: {
    fontWeight: '500'
  },

  // Expand/collapse hint
  expandHint: {
    fontSize: '13px',
    color: '#888',
    marginTop: '2px'
  },

  // Expand/collapse icon
  expandIcon: {
    fontSize: '22px',
    color: COLORS.primary,
    marginLeft: '10px'
  },

  // Expanded content area
  expandedContent: {
    borderTop: '1px solid #eee',
    background: '#fff8f8',
    borderRadius: '0 0 10px 10px',
    padding: '12px'
  }
};