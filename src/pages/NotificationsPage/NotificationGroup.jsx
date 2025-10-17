// src/pages/NotificationsPage/NotificationGroup.jsx
import React from 'react';
import { notificationsStyles } from './styles';
import NotificationCard from '../../components/NotificationCard';
import { 
  canRespondToNotification, 
  handleNotificationAction, 
  getOtherPartyUserId,
  updateInviteStatus 
} from './notificationUtils';
import { sendNotification } from '../../utils/notifications';

const NotificationGroup = ({
  groupKey,
  notes,
  isExpanded,
  onToggleExpanded,
  sender,
  user,
  respondingId,
  setRespondingId,
  response,
  setResponse,
  justSuggestedId,
  setNotifications,
  setJustSuggestedId
}) => {
  const first = notes[0];

  const handleAccept = async (note) => {
    // Mark as accepted and notify sender
    // IMPORTANT: Always preserve original buyer/seller IDs
    await sendNotification({
      recipientId: note.senderId,
      senderId: user.uid,
      type: 'invite-response',
      title: 'Invite Accepted',
      message: `Your invite for ${note.date} at ${note.time} at ${note.location?.address || ''} was accepted.`,
      date: note.date,
      time: note.time,
      location: note.location,
      status: 'accepted',
      buyerId: note.buyerId,    // Preserve original buyer
      sellerId: note.sellerId,  // Preserve original seller
      listingId: note.listingId
    });
    
    await updateInviteStatus(note.id, 'accepted', '', '', '');
    
    // Add calendar event for both users
    // IMPORTANT: Keep original buyer/seller roles - they NEVER switch
    const { addCalendarEvent } = await import('../../utils/calendarUtils');
    await addCalendarEvent({
      listingId: note.listingId || '',
      buyerId: note.buyerId,   // Use original buyerId
      sellerId: note.sellerId, // Use original sellerId
      date: note.date,
      time: note.time,
      location: note.location || '',
      title: note.title || 'Meetup'
    });
    
    handleNotificationAction({ 
      setNotifications, 
      setRespondingId, 
      setJustSuggestedId, 
      setResponse, 
      note 
    }, 'accepted');
  };

  const handleReject = async (note) => {
    // Preserve original buyer/seller IDs
    await sendNotification({
      recipientId: note.senderId,
      senderId: user.uid,
      type: 'invite-response',
      title: 'Invite Rejected',
      message: `Your invite for ${note.date} at ${note.time} at ${note.location?.address || ''} was rejected.`,
      date: note.date,
      time: note.time,
      location: note.location,
      status: 'rejected',
      buyerId: note.buyerId,    // Preserve original buyer
      sellerId: note.sellerId,  // Preserve original seller
      listingId: note.listingId
    });
    
    await updateInviteStatus(note.id, 'rejected', '', '', '');
    handleNotificationAction({ 
      setNotifications, 
      setRespondingId, 
      setJustSuggestedId, 
      setResponse, 
      note 
    }, 'rejected');
  };

  const handleSuggest = async (note, { date, time }) => {
    // Get the other user's ID (recipient)
    const recipientUserId = getOtherPartyUserId(note, user.uid);
    
    // Update local state/UI
    handleNotificationAction({ 
      setNotifications, 
      setRespondingId, 
      setJustSuggestedId, 
      setResponse, 
      note, 
      response: { date, time } 
    }, 'suggested');
    
    // Send notification to the other party
    // IMPORTANT: Preserve original buyer/seller IDs - they NEVER switch
    await sendNotification({
      recipientId: recipientUserId,
      senderId: user.uid,
      type: 'invite-response',
      title: 'Invite - New Time Suggested',
      message: `Suggested new time: ${date} at ${time} at ${note.location?.address || ''}`,
      date,
      time,
      location: note.location,
      status: 'pending',
      buyerId: note.buyerId,    // Preserve original buyer
      sellerId: note.sellerId,  // Preserve original seller
      listingId: note.listingId
    });
    
    // Update the status of the current notification
    await updateInviteStatus(note.id, 'pending', `Suggested new time: ${date} at ${time}`, date, time, true);
  };

  return (
    <div style={notificationsStyles.groupContainer}>
      <div 
        style={notificationsStyles.groupHeader} 
        onClick={() => onToggleExpanded(groupKey)}
      >
        <div style={notificationsStyles.groupContent}>
          <div style={notificationsStyles.groupTitle}>
            {first.title}{' '}
            <span style={notificationsStyles.groupCount}>
              ({notes.length})
            </span>
          </div>
          
          {first.senderId && sender && (
            <div style={notificationsStyles.senderInfo}>
              From: <strong style={notificationsStyles.senderName}>
                {sender.name || sender.email || first.senderId}
              </strong>
            </div>
          )}
          
          <div style={notificationsStyles.groupMessage}>{first.message}</div>
          
          {first.location && (
            <div style={notificationsStyles.locationInfo}>
              <span style={notificationsStyles.locationLabel}>Location:</span>{' '}
              {first.location.address || 'No location'}
            </div>
          )}
          
          <div style={notificationsStyles.expandHint}>
            {isExpanded ? 'Click to collapse' : 'Click to expand'}
          </div>
        </div>
        
        <div style={notificationsStyles.expandIcon}>
          {isExpanded ? '▾' : '▸'}
        </div>
      </div>
      
      {/* Expanded: show all notifications in this group */}
      {isExpanded && (
        <div style={notificationsStyles.expandedContent}>
          {notes.map(note => {
            const canRespond = canRespondToNotification(note, user, justSuggestedId);
            
            return (
              <NotificationCard
                key={note.id}
                note={note}
                senders={{ [note.senderId]: sender }}
                user={user}
                respondingId={respondingId}
                setRespondingId={setRespondingId}
                response={response}
                setResponse={setResponse}
                canRespond={canRespond}
                handleAccept={() => handleAccept(note)}
                handleReject={() => handleReject(note)}
                handleSuggest={(suggestionData) => handleSuggest(note, suggestionData)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default NotificationGroup;