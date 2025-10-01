import React, { useState } from "react";
import GeocodeComponent from "./GeocodeComponent";
import MapComponent from "./MapComponent";
import buildingList from "../data/buildingList";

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
  // Location selection state
  const [selectedLocation, setSelectedLocation] = useState(null); // { address, lat, lng }
  const [mapCenter, setMapCenter] = useState({ lat: 40.508, lng: -88.991 });
  const [selectedBuilding, setSelectedBuilding] = useState("");

  const handleSubmit = () => {
    if (!date || !time) {
      setError("Please select a date and time.");
      return;
    }
    if (!selectedLocation) {
      setError("Please select a meeting location (search or click on the map).");
      return;
    }
    setError("");
    setOpen(false);
    if (onSubmit) onSubmit({ date, time, location: selectedLocation });
    setDate(initialDate);
    setTime(initialTime);
    setSelectedLocation(null);
    setMapCenter({ lat: 40.508, lng: -88.991 });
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
            background: '#fff', borderRadius: 12, padding: 32, minWidth: 420, minHeight: 540, boxShadow: '0 4px 32px rgba(0,0,0,0.13)',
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
            {/* Location selection UI inside modal */}
            <div style={{ display: 'flex', gap: 24, marginTop: 8, alignItems: 'stretch', minHeight: 260 }}>
              <div style={{ flex: 1 }}>
                {/* Building dropdown */}
                <label style={{ fontWeight: 500, marginBottom: 4, display: 'block' }}>Select a building:</label>
                <select
                  value={selectedBuilding}
                  onChange={e => {
                    const val = e.target.value;
                    setSelectedBuilding(val);
                    if (val) {
                      const b = buildingList.find(b => b.name === val);
                      if (b) {
                        setSelectedLocation({ lat: b.lat, lng: b.lng, address: b.name });
                        setMapCenter({ lat: b.lat, lng: b.lng });
                      }
                    }
                  }}
                  style={{ width: '100%', padding: 8, borderRadius: 6, border: '1.5px solid #d50032', fontSize: 15, marginBottom: 10 }}
                >
                  <option value="">-- Select a building --</option>
                  {buildingList.map(b => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                </select>
                <div style={{ margin: '10px 0', fontWeight: 500 }}>Or search for a place:</div>
                <GeocodeComponent
                  onResult={({ lat, lng, address }) => {
                    setSelectedLocation({ lat, lng, address });
                    setMapCenter({ lat, lng });
                    setSelectedBuilding("");
                  }}
                />
                {selectedLocation && (
                  <div style={{ marginTop: 8, fontSize: 15, color: '#333' }}>
                    <b>Selected:</b> {selectedLocation.address} <br />
                    <span style={{ fontSize: 13, color: '#888' }}>({selectedLocation.lat}, {selectedLocation.lng})</span>
                  </div>
                )}
              </div>
              <div style={{ flex: 2, minWidth: 220, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ flex: 1, display: 'flex' }}>
                  <MapComponent
                    center={mapCenter}
                    marker={selectedLocation ? { lat: selectedLocation.lat, lng: selectedLocation.lng } : mapCenter}
                    width={'100%'}
                    height={'100%'}
                    zoom={15}
                    style={{ flex: 1, height: '100%' }}
                    onClick={e => {
                      if (e && e.latLng) {
                        const lat = e.latLng.lat();
                        const lng = e.latLng.lng();
                        setSelectedLocation({ lat, lng, address: `Lat: ${lat}, Lng: ${lng}` });
                        setMapCenter({ lat, lng });
                        setSelectedBuilding("");
                      }
                    }}
                  />
                </div>
                <div style={{ fontSize: 13, color: '#888', marginTop: 4 }}>Click on the map to drop a pin.</div>
              </div>
            </div>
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
