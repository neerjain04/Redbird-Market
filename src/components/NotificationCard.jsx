import React from "react";
import MeetingTimeButton from "./ScheduleMeetButton";

const NotificationCard = ({ note, senders, user, respondingId, setRespondingId, response, setResponse, handleAccept, handleReject, handleSuggest, canRespond }) => {
  const isInvite = note.type === 'invite';
  const isInviteResponse = note.type === 'invite-response';
  const isPending = note.status === 'pending';
  const isSuggested = note.status === 'suggested';
  return (
    <div style={{ marginBottom: 16, padding: 12, border: '1px solid #eee', borderRadius: 8, background: '#fff' }}>
      <div style={{ fontWeight: 700, color: '#d50032', fontSize: 16, marginBottom: 4 }}>{note.title}</div>
      <div style={{ fontSize: 14, color: '#555', marginBottom: 2 }}>
        {note.senderId && senders[note.senderId] && (
          <>From: <strong>{senders[note.senderId].name || senders[note.senderId].email || note.senderId}</strong></>
        )}
      </div>
      <div style={{ fontSize: 15, marginBottom: 4 }}>
        <span style={{ fontWeight: 500 }}>Date/Time:</span> {note.responseDate || note.date} at {note.responseTime || note.time}
      </div>
      <div style={{ fontSize: 15, marginBottom: 4 }}>
        <span style={{ fontWeight: 500 }}>Location:</span> {note.location?.address || 'No location'}
      </div>
      {(isInvite || isInviteResponse) && (
        <div style={{ fontSize: 15, marginBottom: 4 }}>
          <span style={{ fontWeight: 500 }}>Proposed:</span> {note.responseDate || note.date} at {note.responseTime || note.time} at {note.location?.address || 'No location'}
        </div>
      )}
      {note.status && (
        <div
          style={{
            fontSize: 14,
            color:
              note.status === 'pending' ? '#b71c1c' :
              note.status === 'suggested' ? '#1a8917' :
              note.status === 'rejected' ? '#b71c1c' :
              '#1a8917',
            fontWeight: 600
          }}
        >
          Status: {note.status.charAt(0).toUpperCase() + note.status.slice(1)}
        </div>
      )}
      <div style={{ fontSize: 12, color: '#888', marginBottom: 4, textAlign: 'right' }}>
        {note.createdAt && note.createdAt.toDate ? note.createdAt.toDate().toLocaleString() : ''}
      </div>
      {/* Invite/response actions for both parties */}
  {/* Hide action buttons for whoever last acted on this notification */}
  {canRespond && respondingId === null && user.uid !== note.lastActionBy && (
    <div style={{ marginTop: 12, display: 'flex', gap: 10 }}>
      <button
        style={{ background: '#1a8917', color: '#fff', border: 'none', borderRadius: 6, padding: '7px 18px', fontWeight: 600, fontSize: 15, cursor: 'pointer', transition: 'background 0.2s' }}
        onClick={() => handleAccept(note)}
      >Accept</button>
      <button
        style={{ background: '#d50032', color: '#fff', border: 'none', borderRadius: 6, padding: '7px 18px', fontWeight: 600, fontSize: 15, cursor: 'pointer', transition: 'background 0.2s' }}
        onClick={() => handleReject(note)}
      >Reject</button>
      <button
        style={{ background: '#fff', color: '#d50032', border: '1.5px solid #d50032', borderRadius: 6, padding: '7px 18px', fontWeight: 600, fontSize: 15, cursor: 'pointer', transition: 'background 0.2s' }}
        onClick={() => setRespondingId(note.id)}
      >Suggest New Time</button>
    </div>
  )}
  {/* Suggest new time form */}
  {canRespond && respondingId === note.id && (
    <MeetingTimeButton
      label="Suggest New Time"
      onSubmit={({ date, time }) => {
        setResponse({ ...response, date, time });
        handleSuggest(note, { date, time });
        setRespondingId(null);
      }}
      initialDate={note.date}
      initialTime={note.time}
      style={{ marginTop: 12 }}
      open={true}
      onCancel={() => setRespondingId(null)}
    />
  )}
    </div>
  );
};

export default NotificationCard;
