// src/pages/NotificationsPage/NotificationsList.jsx
import React from 'react';
import { notificationsStyles } from './styles';
import { groupNotifications } from './notificationUtils';
import NotificationGroup from './NotificationGroup';

const NotificationsList = ({
  notifications,
  setNotifications,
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
  if (notifications.length === 0) {
    return (
      <div style={notificationsStyles.emptyState}>
        No notifications.
      </div>
    );
  }

  // Group notifications by senderId and type
  const grouped = groupNotifications(notifications);

  const toggleExpanded = (groupKey) => {
    setExpanded(prev => ({ ...prev, [groupKey]: !prev[groupKey] }));
  };

  return (
    <>
      {Object.entries(grouped).map(([groupKey, notes]) => {
        const first = notes[0];
        const isExpanded = expanded[groupKey];
        const sender = first.senderId && senders[first.senderId];

        return (
          <NotificationGroup
            key={groupKey}
            groupKey={groupKey}
            notes={notes}
            isExpanded={isExpanded}
            onToggleExpanded={toggleExpanded}
            sender={sender}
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
    </>
  );
};

export default NotificationsList;