import React from "react";
import MeetingTimeButton from "./ScheduleMeetButton";
import MapComponent from "./MapComponent";

const NotificationCard = ({ note, senders, user, respondingId, setRespondingId, response, setResponse, handleAccept, handleReject, handleSuggest, canRespond }) => {
  const isInvite = note.type === 'invite';
  const isInviteResponse = note.type === 'invite-response';
  const isPending = note.status === 'pending';
  const isSuggested = note.status === 'suggested';
  // Default location (Milner Library)
  const mapCenter = { lat: 40.508, lng: -88.991 };
  return (
    <div style={{
      marginBottom: 16,
      padding: 0,
      border: '1px solid #eee',
      borderRadius: 10,
      background: '#fff',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'stretch',
      minHeight: 180,
      maxWidth: 700,
      width: '100%',
      boxShadow: '0 2px 8px #d5003211',
      overflow: 'hidden',
    }}>
      {/* Details on the left */}
      <div style={{
        flex: 1,
        minWidth: 0,
        padding: '20px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: 5,
        justifyContent: 'center',
        alignItems: 'flex-start',
        textAlign: 'left',
        height: '100%',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}>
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
          <div style={{
            marginTop: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            maxHeight: 120,
            overflowY: 'auto',
            width: '120px',
            minWidth: 0,
          }}>
            <button
              style={{ background: '#1a8917', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 0', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'background 0.2s', width: '100%' }}
              onClick={() => handleAccept(note)}
            >Accept</button>
            <button
              style={{ background: '#d50032', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 0', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'background 0.2s', width: '100%' }}
              onClick={() => handleReject(note)}
            >Reject</button>
            <button
              style={{ background: '#fff', color: '#d50032', border: '1.5px solid #d50032', borderRadius: 6, padding: '6px 0', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'background 0.2s', width: '100%' }}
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
      {/* Map on the right */}
      <div style={{
        width: 280,
        height: 280,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0 10px 10px 0',
        background: '#eee',
        margin: 0,
        boxSizing: 'border-box',
      }}>
        <MapComponent
          center={note.location?.lat && note.location?.lng ? { lat: note.location.lat, lng: note.location.lng } : mapCenter}
          marker={note.location?.lat && note.location?.lng ? { lat: note.location.lat, lng: note.location.lng } : undefined}
          width={250}
          height={250}
        />
      </div>
    </div>
  );
};

export default NotificationCard;
