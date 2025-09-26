import React, { useState } from "react";

/**
 * MeetingTimeButton
 * Generic button for sending or suggesting a meeting time.
 * Props:
 *   label: string (button label, e.g. "Send Invite" or "Suggest New Time")
 *   onSubmit: function({ date, time }) (called after submit)
 *   initialDate: string (optional, pre-fill date)
 *   initialTime: string (optional, pre-fill time)
 *   style: object (optional, for custom button styling)
 */
function MeetingTimeButton({ label = "Send Invite", onSubmit, initialDate = "", initialTime = "", style, open: forceOpen, onCancel }) {
  const [open, setOpen] = useState(!!forceOpen);
  const [date, setDate] = useState(initialDate);
  const [time, setTime] = useState(initialTime);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!date || !time) {
      setError("Please select a date and time.");
      return;
    }
    setError("");
    setOpen(false);
    if (onSubmit) onSubmit({ date, time });
    setDate(initialDate);
    setTime(initialTime);
  };

  return (
    <>
      {!forceOpen && (
        <button
          onClick={() => setOpen(true)}
          style={{
            background: '#d50032',
            color: '#fff',
            border: 'none',
            borderRadius: 6,
            padding: '7px 18px',
            fontWeight: 600,
            fontSize: 15,
            boxShadow: '0 2px 8px rgba(213,0,50,0.08)',
            cursor: 'pointer',
            transition: 'background 0.2s',
            ...style,
          }}
          onMouseOver={e => e.currentTarget.style.background = '#b71c1c'}
          onMouseOut={e => e.currentTarget.style.background = '#d50032'}
        >
          {label}
        </button>
      )}
      {open && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.18)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{
            background: '#fff', borderRadius: 12, padding: 32, minWidth: 320, boxShadow: '0 4px 32px rgba(0,0,0,0.13)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18
          }}>
            <h3 style={{ color: '#d50032', marginBottom: 8 }}>{label}</h3>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              style={{ padding: 8, borderRadius: 6, border: '1.5px solid #d50032', fontSize: 16, width: '100%' }}
            />
            <input
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
              style={{ padding: 8, borderRadius: 6, border: '1.5px solid #d50032', fontSize: 16, width: '100%' }}
            />
            {error && <div style={{ color: '#d50032', fontSize: 15 }}>{error}</div>}
            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              <button
                onClick={handleSubmit}
                style={{
                  background: '#d50032', color: '#fff', border: 'none', borderRadius: 6, padding: '7px 18px', fontWeight: 600,
                  fontSize: 15, cursor: 'pointer'
                }}
              >
                {label}
              </button>
              <button
                onClick={() => {
                  setOpen(false);
                  if (onCancel) onCancel();
                }}
                style={{ background: '#fff', color: '#d50032', border: '1.5px solid #d50032', borderRadius: 6, padding: '7px 18px', fontWeight: 600, fontSize: 15, cursor: 'pointer' }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MeetingTimeButton;
