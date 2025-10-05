import React from "react";
import MapComponent from "./MapComponent";
import ScheduleMeetButton from "./ScheduleMeetButton";

const NotificationCard = ({ note, senders, user, respondingId, setRespondingId, response, setResponse, handleAccept, handleReject, handleSuggest, canRespond }) => {
  const isInvite = note.type === 'invite';
  const isInviteResponse = note.type === 'invite-response';
  const isPending = note.status === 'pending';
  const isSuggested = note.status === 'suggested';
  // Default location (Illinois State University)
  const mapCenter = { lat: 40.51076, lng: -88.99346 };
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
        justifyContent: 'space-between',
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
          <div style={{ width: '100%' }}>
            <div style={{
              display: 'flex',
              flexDirection: 'row',
              gap: 12,
              marginTop: 18,
              width: '100%',
              alignItems: 'center',
              justifyContent: 'flex-start',
              flexWrap: 'wrap',
            }}>
              <button
                style={{ background: '#1a8917', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 18px', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'background 0.2s', minWidth: 90, maxWidth: 120, height: 36 }}
                onClick={() => handleAccept(note)}
              >Accept</button>
              <button
                style={{ background: '#d50032', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 18px', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'background 0.2s', minWidth: 90, maxWidth: 120, height: 36 }}
                onClick={() => handleReject(note)}
              >Reject</button>
            </div>
            <div style={{ width: 204, marginTop: 10 }}>
              <button
                style={{ background: '#fff', color: '#d50032', border: '1.5px solid #d50032', borderRadius: 6, padding: '4px 0', fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'background 0.2s', width: '100%', height: 32 }}
                onClick={() => setRespondingId(note.id)}
              >Suggest New Time</button>
            </div>
          </div>
        )}
        {/* Suggest new time form */}
        {canRespond && respondingId === note.id && (
          <ScheduleMeetButton
            recipientId={note.senderId === user.uid ? note.recipientId : note.senderId}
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
        width: 240,
        height: 240,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0 16px 16px 0',
        margin: 0,
        boxSizing: 'border-box',
        padding: '24px 10px',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
        }}>
          <div style={{
            borderRadius: 14,
            boxShadow: '0 2px 12px #d5003222',
            border: '1.5px solid #e0e0e0',
            background: '#fff',
            padding: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 180,
            height: 180,
          }}>
            <MapComponent
              center={note.location?.lat && note.location?.lng ? { lat: note.location.lat, lng: note.location.lng } : mapCenter}
              marker={note.location?.lat && note.location?.lng ? { lat: note.location.lat, lng: note.location.lng } : undefined}
              width={170}
              height={170}
              zoom={16}
              style={{ borderRadius: 10, maxWidth: '100%', maxHeight: '100%' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationCard;
