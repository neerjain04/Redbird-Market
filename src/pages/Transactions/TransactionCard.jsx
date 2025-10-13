// src/pages/Transactions/TransactionCard.jsx
import React from 'react';
import { PLATFORM } from '../../constants';
import { transactionStyles, getStatusColor, getStatusIcon } from './styles';

const TransactionCard = ({ transaction, formatDate }) => {
  return (
    <div style={transactionStyles.transactionCard}>
      <div style={transactionStyles.transactionHeader}>
        <div style={transactionStyles.transactionType}>
          <span style={transactionStyles.typeIcon}>
            {transaction.type === 'purchase' ? '🛒' : '💳'}
          </span>
          <span style={transactionStyles.typeText}>
            {transaction.type === 'purchase' ? 'Purchase' : 'Sale'}
          </span>
        </div>
        <div style={transactionStyles.transactionStatus}>
          <span 
            style={{
              ...transactionStyles.statusBadge,
              backgroundColor: getStatusColor(transaction.status)
            }}
          >
            {getStatusIcon(transaction.status)}
            {transaction.status}
          </span>
        </div>
      </div>

      <div style={transactionStyles.transactionDetails}>
        <div style={transactionStyles.itemInfo}>
          <h3 style={transactionStyles.itemTitle}>
            {transaction.listingTitle}
          </h3>
          <div style={transactionStyles.otherParty}>
            {transaction.type === 'purchase' ? 'Seller: ' : 'Buyer: '}
            <span style={transactionStyles.partyName}>
              {transaction.otherUser?.name || 'Unknown User'}
            </span>
          </div>
        </div>

        <div style={transactionStyles.amountInfo}>
          <div style={transactionStyles.totalAmount}>
            ${transaction.totalAmount?.toFixed(2) || '0.00'}
          </div>
          <div style={transactionStyles.amountBreakdown}>
            <div style={transactionStyles.breakdownItem}>
              Item: ${transaction.amount?.toFixed(2) || '0.00'}
            </div>
            {transaction.type === 'sale' && transaction.serviceFee > 0 && (
              <div style={{
                ...transactionStyles.breakdownItem,
                ...transactionStyles.commissionFee
              }}>
                Commission ({(PLATFORM.FEE_PERCENTAGE * 100)}%): -${transaction.serviceFee?.toFixed(2) || '0.00'}
              </div>
            )}
            {transaction.type === 'purchase' && (
              <div style={{
                ...transactionStyles.breakdownItem,
                ...transactionStyles.noFees
              }}>
                No additional fees! ✨
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={transactionStyles.transactionFooter}>
        <div style={transactionStyles.transactionDate}>
          <span style={transactionStyles.dateIcon}>📅</span>
          {formatDate(transaction.createdAt)}
        </div>
        <div style={transactionStyles.transactionId}>
          ID: {transaction.id.slice(0, 8)}...
        </div>
      </div>
    </div>
  );
};

export default TransactionCard;