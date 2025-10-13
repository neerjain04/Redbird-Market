// src/pages/NotificationsPage/notificationUtils.js
import { doc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../../services/firebase';

// Utility to group notifications by senderId and type
export function groupNotifications(notifications) {
  const grouped = {};
  for (const note of notifications) {
    const groupKey = `${note.senderId || 'unknown'}__${note.type}`;
    if (!grouped[groupKey]) grouped[groupKey] = [];
    grouped[groupKey].push(note);
  }
  return grouped;
}

// Helper: Determines if the current user can respond to a notification
export function canRespondToNotification(note, user, justSuggestedId) {
  // Only allow responses if not accepted or rejected
  if (note.status === 'accepted' || note.status === 'rejected') return false;
  // Only the recipient (not the last actor) can respond
  if (user.uid === note.lastActionBy) return false;
  return note.recipientId === user.uid && note.id !== justSuggestedId;
}

// Helper: Handles state update and alert for notification actions (accept/reject/suggest)
export function handleNotificationAction(
  { setNotifications, setRespondingId, setJustSuggestedId, setResponse, note, response }, 
  action
) {
  // Handle local state update for each action
  if (action === 'suggested') {
    // Immediately set justSuggestedId to hide action buttons for this note
    setJustSuggestedId(note.id);
    setNotifications(prev => prev.map(n => 
      n.id === note.id 
        ? { 
            ...n, 
            status: 'pending', 
            responseMessage: response.message, 
            responseDate: response.date, 
            responseTime: response.time 
          } 
        : n
    ));
    setRespondingId(null);
    setResponse({ status: '', message: '', date: '', time: '' });
  } else if (action === 'accepted') {
    setNotifications(prev => prev.map(n => 
      n.id === note.id ? { ...n, status: 'accepted' } : n
    ));
    setRespondingId(null);
    setResponse({ status: '', message: '', date: '', time: '' });
    setTimeout(() => {
      alert('Invite accepted.');
    }, 0);
  } else if (action === 'rejected') {
    setNotifications(prev => prev.map(n => 
      n.id === note.id ? { ...n, status: 'rejected' } : n
    ));
    setRespondingId(null);
    setResponse({ status: '', message: '', date: '', time: '' });
    setTimeout(() => {
      alert('Invite rejected.');
    }, 0);
  }
}

// Utility to get the other party's user ID for notification
export function getOtherPartyUserId(note, currentUserId) {
  // If you are the sender, the recipient is the other party, and vice versa
  return note.senderId === currentUserId ? note.recipientId : note.senderId;
}

// Helper to update invite status in Firestore
export async function updateInviteStatus(inviteId, status, message, date, time) {
  const inviteRef = doc(db, 'notifications', inviteId);
  await updateDoc(inviteRef, {
    status,
    responseMessage: message || null,
    responseDate: date || null,
    responseTime: time || null,
    lastActionBy: auth.currentUser?.uid || null,
  });
}