import React, { useEffect, useState } from "react";
import { auth } from "../services/firebase";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "../services/firebase";
import { sendNotification } from "../utils/notifications";
import NotificationCard from "../components/NotificationCard";
import { getUserById } from "../utils/userUtils";

// Utility to group notifications by senderId and type
function groupNotifications(notifications) {
  const grouped = {};
  for (const note of notifications) {
    const groupKey = `${note.senderId || 'unknown'}__${note.type}`;
    if (!grouped[groupKey]) grouped[groupKey] = [];
    grouped[groupKey].push(note);
  }
  return grouped;
}

// Helper: Determines if the current user can respond to a notification
// Determines if the current user can respond to a notification
function canRespondToNotification(note, user, justSuggestedId) {
  // Only allow responses if not accepted
  if (note.status === 'accepted') return false;
  const isInvite = note.type === 'invite';
  const isInviteResponse = note.type === 'invite-response';
  const isPending = note.status === 'pending';
  const isSuggested = note.status === 'suggested';
  if (isSuggested) {
    if (user.uid === note.senderId) return false;
    return note.recipientId === user.uid && note.id !== justSuggestedId;
  }
  return ((isInvite && isPending) || (isInviteResponse && isPending && note.recipientId === user.uid)) && note.id !== justSuggestedId;
}

// Helper: Handles state update and alert for notification actions (accept/reject/suggest)
function handleNotificationAction({ setNotifications, setRespondingId, setJustSuggestedId, setResponse, note, response }, action) {
  // Handle local state update for each action
  if (action === 'suggested') {
    setNotifications(prev => prev.map(n => n.id === note.id ? { ...n, status: 'suggested', responseMessage: response.message, responseDate: response.date, responseTime: response.time } : n));
    setRespondingId(null);
    setJustSuggestedId(note.id);
    setResponse({ status: '', message: '', date: '', time: '' });
    setTimeout(() => {
      alert(`Suggested new time: ${response.date} at ${response.time}`);
      setJustSuggestedId(null);
    }, 0);
  } else if (action === 'accepted') {
    setNotifications(prev => prev.map(n => n.id === note.id ? { ...n, status: 'accepted' } : n));
    setRespondingId(null);
    setResponse({ status: '', message: '', date: '', time: '' });
    setTimeout(() => {
      alert('Invite accepted.');
    }, 0);
  } else if (action === 'rejected') {
    setNotifications(prev => prev.map(n => n.id === note.id ? { ...n, status: 'rejected' } : n));
    setRespondingId(null);
    setResponse({ status: '', message: '', date: '', time: '' });
    setTimeout(() => {
      alert('Invite rejected.');
    }, 0);
  }
}

// Utility to get the other party's user ID for notification
function getOtherPartyUserId(note, currentUserId) {
  // If you are the sender, the recipient is the other party, and vice versa
  return note.senderId === currentUserId ? note.recipientId : note.senderId;
}

/**
 * NotificationsPage
 * Shows meeting invites and lets seller accept, reject, or suggest new time/date with a message.
 */


function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [expanded, setExpanded] = useState({}); // Track expanded state for notification groups
  const user = auth.currentUser;
  const [respondingId, setRespondingId] = useState(null);
  const [justSuggestedId, setJustSuggestedId] = useState(null); // Track which notification was just suggested
  const [response, setResponse] = useState({ status: "", message: "", date: "", time: "" });
  const [error, setError] = useState("");

  // Listen for notifications for this user
  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "notifications"),
      where("recipientId", "==", user.uid),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setNotifications(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, [user]);

  // Get sender profiles using userUtils
  const [senders, setSenders] = useState({});
  useEffect(() => {
    async function fetchSenders() {
      const senderIds = [...new Set(notifications.map(n => n.senderId).filter(Boolean))];
      const profiles = {};
      for (const id of senderIds) {
        profiles[id] = await getUserById(id);
      }
      setSenders(profiles);
    }
    if (notifications.length > 0) fetchSenders();
  }, [notifications]);

  // Group notifications by senderId and type
  const grouped = groupNotifications(notifications);

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 24 }}>
      <h1 style={{ color: '#d50032', fontWeight: 700, fontSize: 32, marginBottom: 24, textAlign: 'center' }}>Notifications</h1>
      {notifications.length === 0 ? (
        <div style={{ color: '#888', fontSize: 18, textAlign: 'center' }}>No notifications.</div>
      ) : (
        Object.entries(grouped).map(([groupKey, notes]) => {
          const first = notes[0];
          const isExpanded = expanded[groupKey];
          const sender = first.senderId && senders[first.senderId];
          // Group summary card
          return (
            <div key={groupKey} style={{ marginBottom: 18, border: '1.5px solid #e0e0e0', borderRadius: 10, background: '#f9f9ff', boxShadow: '0 2px 8px #0001', position: 'relative', padding: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', padding: 18, cursor: 'pointer' }} onClick={() => setExpanded(e => ({ ...e, [groupKey]: !e[groupKey] }))}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: '#d50032', fontSize: 18 }}>{first.title} <span style={{ color: '#888', fontWeight: 400, fontSize: 15 }}>({notes.length})</span></div>
                  {first.senderId && sender && (
                    <div style={{ fontSize: 14, color: '#555', marginBottom: 2 }}>
                      From: <strong>{sender.name || sender.email || first.senderId}</strong>
                    </div>
                  )}
                  <div style={{ fontSize: 15, color: '#444' }}>{first.message}</div>
                  {first.location && (
                    <div style={{ fontSize: 14, color: '#888', marginTop: 2 }}>
                      <span style={{ fontWeight: 500 }}>Location:</span> {first.location.address || 'No location'}
                    </div>
                  )}
                  <div style={{ fontSize: 13, color: '#888', marginTop: 2 }}>{isExpanded ? 'Click to collapse' : 'Click to expand'}</div>
                </div>
                <div style={{ fontSize: 22, color: '#d50032', marginLeft: 10 }}>{isExpanded ? '▾' : '▸'}</div>
              </div>
              {/* Expanded: show all notifications in this group */}
              {isExpanded && (
                <div style={{ borderTop: '1px solid #eee', background: '#fff8f8', borderRadius: '0 0 10px 10px', padding: 12 }}>
                  {notes.map(note => {
                    // Use helper for response logic
                    const canRespond = canRespondToNotification(note, user, justSuggestedId);
                    return (
                      <NotificationCard
                        key={note.id}
                        note={note}
                        senders={senders}
                        user={user}
                        respondingId={respondingId}
                        setRespondingId={setRespondingId}
                        response={response}
                        setResponse={setResponse}
                        canRespond={canRespond}
                        handleAccept={async (note) => {
                          // Mark as accepted and notify sender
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
                          });
                          await updateInviteStatus(note.id, 'accepted');
                          // Add calendar event for both users
                          await import("../utils/calendarUtils").then(({ addCalendarEvent }) =>
                            addCalendarEvent({
                              listingId: note.listingId || '',
                              buyerId: note.senderId,
                              sellerId: user.uid,
                              date: note.date,
                              time: note.time,
                              location: note.location || '',
                              title: note.title || 'Meetup'
                            })
                          );
                          handleNotificationAction({ setNotifications, setRespondingId, setJustSuggestedId, setResponse, note }, 'accepted');
                        }}
                        handleReject={async (note) => {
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
                          });
                          await updateInviteStatus(note.id, 'rejected');
                          handleNotificationAction({ setNotifications, setRespondingId, setJustSuggestedId, setResponse, note }, 'rejected');
                        }}
                        // Suggest New Time handler: sends a notification to the other party and updates local state
                        handleSuggest={async (note, { date, time }) => {
                          // Get the other user's ID (recipient)
                          const recipientUserId = getOtherPartyUserId(note, user.uid);
                          // Send notification to the other party
                          await sendNotification({
                            recipientId: recipientUserId,
                            senderId: user.uid,
                            type: 'invite-response',
                            title: 'Invite - New Time Suggested',
                            message: `Suggested new time: ${date} at ${time} at ${note.location?.address || ''}`,
                            date,
                            time,
                            location: note.location,
                            status: 'suggested',
                          });
                          // Update the status of the current notification
                          await updateInviteStatus(note.id, 'suggested', `Suggested new time: ${date} at ${time}`, date, time);
                          // Update local state/UI
                          handleNotificationAction({ setNotifications, setRespondingId, setJustSuggestedId, setResponse, note, response: { date, time } }, 'suggested');
                        }}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

// Helper to update invite status in Firestore
async function updateInviteStatus(inviteId, status, message, date, time) {
  const { doc, updateDoc } = await import("firebase/firestore");
  const inviteRef = doc(db, "notifications", inviteId);
  await updateDoc(inviteRef, {
    status,
    responseMessage: message || null,
    responseDate: date || null,
    responseTime: time || null,
    lastActionBy: auth.currentUser?.uid || null,
  });
}

const btnStyle = {
  background: '#d50032', color: '#fff', border: 'none', borderRadius: 6, padding: '7px 18px', fontWeight: 600, fontSize: 15, cursor: 'pointer', transition: 'background 0.2s',
};

export default NotificationsPage;
