import React, { useEffect, useState } from "react";
import { getUserById } from "../utils/userUtils";
import MapComponent from "./MapComponent";

// CalendarCard: displays a single accepted calendar event with buyer/seller info
function CalendarCard({ event }) {
  // Default location (Milner Library)
  const mapCenter = { lat: 40.508, lng: -88.991 };
  const [buyer, setBuyer] = useState(null);
  const [seller, setSeller] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      if (event.buyerId) setBuyer(await getUserById(event.buyerId));
      if (event.sellerId) setSeller(await getUserById(event.sellerId));
    }
    fetchUsers();
  }, [event.buyerId, event.sellerId]);

  return (
    <div style={{
      background: '#fff8f8',
      border: '1.5px solid #e0e0e0',
      borderRadius: 12,
      boxShadow: '0 2px 8px #d5003211',
      padding: 5,
      marginBottom: 24,
      display: 'flex',
      flexDirection: 'row',
      maxWidth: 700,
      margin: '0 auto',
      position: 'relative',
      minHeight: 180,
      height: 180,
      overflow: 'hidden',
      alignItems: 'center',
    }}>
      {/* Details on the left */}
      <div style={{
        flex: 1,
        padding: '24px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 5,
        justifyContent: 'center',
        height: '100%',
        alignItems: 'flex-start',
        textAlign: 'left',
      }}>
        <div style={{ fontWeight: 700, color: '#d50032', fontSize: 20, marginBottom: 4 }}>
          {event.title || 'Meetup'}
        </div>
        <div style={{ fontSize: 16, color: '#444' }}>
          <span style={{ fontWeight: 500 }}>Time:</span> {event.time}
        </div>
        <div style={{ fontSize: 16, color: '#444' }}>
          <span style={{ fontWeight: 500 }}>Location:</span> {event.location?.address || "No location"}
        </div>
        <div style={{ fontSize: 15, color: '#888' }}>
          <span style={{ fontWeight: 500 }}>Buyer:</span> {buyer ? buyer.name : "Loading..."}
        </div>
        <div style={{ fontSize: 15, color: '#888' }}>
          <span style={{ fontWeight: 500 }}>Seller:</span> {seller ? seller.name : "Loading..."}
        </div>
      </div>
      {/* Map on the right */}
      <div style={{ flex: '0 0 220px', height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '0 12px 12px 0', background: '#eee', margin: '0 20px 0 0' }}>
        <MapComponent
          center={event.location?.lat && event.location?.lng ? { lat: event.location.lat, lng: event.location.lng } : mapCenter}
          marker={event.location?.lat && event.location?.lng ? { lat: event.location.lat, lng: event.location.lng } : undefined}
          width={200}
          height={140}
        />
      </div>
    </div>
  );
}

export default CalendarCard;
