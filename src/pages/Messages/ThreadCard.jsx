// Messages/ThreadCard.jsx
// Component for displaying individual message thread

import React from 'react';
import { styles } from './styles';

const ThreadCard = ({ thread, userInfo, currentUserId, onThreadClick }) => {
  const info = userInfo || {};

  const formatTimestamp = (timestamp) => {
    if (!timestamp?.toDate) return '';
    return timestamp.toDate().toLocaleString();
  };

  const handleCardClick = () => {
    onThreadClick(thread.id);
  };

  return (
    <div
      onClick={handleCardClick}
      style={styles.threadCard}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-1px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
      }}
    >
      <img 
        src={info.profilePic || '/default-avatar.png'} 
        alt="User avatar" 
        style={styles.avatar}
      />
      
      <div style={styles.threadInfo}>
        <div style={styles.userName}>
          {info.name || 'User'}
        </div>
        
        <div style={styles.lastMessageContainer}>
          <span style={styles.lastMessageLabel}>Last message:</span>{' '}
          {thread.lastMessage ? (
            thread.lastMessage
          ) : (
            <span style={styles.noMessageText}>No messages yet</span>
          )}
        </div>
        
        <div style={styles.timestamp}>
          Updated: {formatTimestamp(thread.lastUpdated)}
        </div>
      </div>
    </div>
  );
};

export default ThreadCard;