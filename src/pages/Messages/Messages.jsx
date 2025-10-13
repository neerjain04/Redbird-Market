// Messages/Messages.jsx
// Refactored messages page with extracted components

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { styles } from './styles';
import { useMessagesData } from './useMessagesData';
import ThreadsList from './ThreadsList';

const Messages = () => {
  const navigate = useNavigate();
  const { threads, userInfos, loading, currentUser } = useMessagesData();

  const handleThreadClick = (threadId) => {
    navigate(`/direct/${threadId}`);
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>My Messages</h1>
        </div>
        <div style={styles.content}>
          <div style={styles.emptyStateContainer}>
            <p style={styles.emptyStateText}>Loading messages...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>My Messages</h1>
        </div>
        <div style={styles.content}>
          <div style={styles.emptyStateContainer}>
            <p style={styles.emptyStateText}>Please log in to view your messages.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>My Messages</h1>
      </div>
      
      <div style={styles.content}>
        <ThreadsList
          threads={threads}
          userInfos={userInfos}
          currentUserId={currentUser.uid}
          onThreadClick={handleThreadClick}
        />
      </div>
    </div>
  );
};

export default Messages;