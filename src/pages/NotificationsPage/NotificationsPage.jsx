// src/pages/NotificationsPage/NotificationsPage.jsx
import React from 'react';
import { auth } from '../../services/firebase';
import { notificationsStyles } from './styles';
import { useNotifications } from './useNotifications';
import NotificationsList from './NotificationsList';

/**
 * NotificationsPage
 * Shows meeting invites and lets seller accept, reject, or suggest new time/date with a message.
 */
const NotificationsPage = () => {
  const user = auth.currentUser;
  
  const {
    notifications,
    setNotifications,
    senders,
    expanded,
    setExpanded,
    respondingId,
    setRespondingId,
    justSuggestedId,
    setJustSuggestedId,
    response,
    setResponse
  } = useNotifications(user);

  return (
    <div style={notificationsStyles.container}>
      <h1 style={notificationsStyles.title}>Notifications</h1>
      
      <NotificationsList
        notifications={notifications}
        setNotifications={setNotifications}
        senders={senders}
        expanded={expanded}
        setExpanded={setExpanded}
        user={user}
        respondingId={respondingId}
        setRespondingId={setRespondingId}
        response={response}
        setResponse={setResponse}
        justSuggestedId={justSuggestedId}
        setJustSuggestedId={setJustSuggestedId}
      />
    </div>
  );
};

export default NotificationsPage;