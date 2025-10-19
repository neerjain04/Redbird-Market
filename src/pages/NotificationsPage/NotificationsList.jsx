// src/pages/NotificationsPage/NotificationsList.jsx
import React from 'react';
import { notificationsStyles } from './styles';
import { groupNotifications } from './notificationUtils';
import NotificationGroup from './NotificationGroup';
import { COLORS } from '../../constants';

// Empty Bell Icon SVG
const EmptyBellIcon = () => (
  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke={COLORS.primary} strokeWidth="1.5" opacity="0.3">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    <circle cx="18" cy="6" r="3" fill={COLORS.primary} />
  </svg>
);

// Loading Spinner SVG
const LoadingSpinner = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke={COLORS.primary} strokeWidth="3" strokeLinecap="round" strokeDasharray="32 32" opacity="0.25" />
    <circle cx="12" cy="12" r="10" stroke={COLORS.primary} strokeWidth="3" strokeLinecap="round" strokeDasharray="32 32" strokeDashoffset="8">
      <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite" />
    </circle>
  </svg>
);

const NotificationsList = ({
  notifications,
  setNotifications,
  loading,
  senders,
  expanded,
  setExpanded,
  user,
  respondingId,
  setRespondingId,
  response,
  setResponse,
  justSuggestedId,
  setJustSuggestedId
}) => {
  // Show loading state
  if (loading) {
    return (
      <div style={notificationsStyles.loadingState}>
        <LoadingSpinner />
        <h3 style={notificationsStyles.loadingTitle}>Loading notifications...</h3>
        <p style={notificationsStyles.loadingMessage}>
          Please wait while we fetch your notifications
        </p>
      </div>
    );
  }

  // Show empty state
  if (notifications.length === 0) {
    return (
      <div style={notificationsStyles.emptyState}>
        <EmptyBellIcon />
        <h3 style={notificationsStyles.emptyTitle}>No Notifications</h3>
        <p style={notificationsStyles.emptyMessage}>
          You're all caught up! We'll notify you when something happens.
        </p>
      </div>
    );
  }

  // Group notifications by conversation chain
  const grouped = groupNotifications(notifications);

  const toggleExpanded = (groupKey) => {
    setExpanded(prev => ({ ...prev, [groupKey]: !prev[groupKey] }));
  };

  // Sort groups by most recent notification (newest conversations first)
  const sortedGroups = Object.entries(grouped).sort(([, notesA], [, notesB]) => {
    const latestA = notesA[notesA.length - 1];
    const latestB = notesB[notesB.length - 1];
    const timeA = latestA.createdAt?.toMillis ? latestA.createdAt.toMillis() : 0;
    const timeB = latestB.createdAt?.toMillis ? latestB.createdAt.toMillis() : 0;
    return timeB - timeA; // Newest first
  });

  return (
    <div style={notificationsStyles.notificationsList}>
      {sortedGroups.map(([groupKey, notes]) => {
        const isExpanded = expanded[groupKey];
        // Reverse notes to show newest first within each group
        const reversedNotes = [...notes].reverse();

        return (
          <NotificationGroup
            key={groupKey}
            groupKey={groupKey}
            notes={reversedNotes}
            isExpanded={isExpanded}
            onToggleExpanded={toggleExpanded}
            senders={senders}
            user={user}
            respondingId={respondingId}
            setRespondingId={setRespondingId}
            response={response}
            setResponse={setResponse}
            justSuggestedId={justSuggestedId}
            setNotifications={setNotifications}
            setJustSuggestedId={setJustSuggestedId}
          />
        );
      })}
    </div>
  );
};

export default NotificationsList;