import React, { useState, useEffect } from "react";
import { auth, db } from "../services/firebase";
import { collection, query, where, orderBy, onSnapshot, addDoc, serverTimestamp } from "firebase/firestore";
import Calendar from "react-calendar";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";

// CalendarPage: Shows user's scheduled events and lets them view details for each day
function CalendarPage() {
  const user = auth.currentUser;
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load events for the current user (buyer or seller)
  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "calendarEvents"),
      where("$or", "in", [
        ["buyerId", "==", user.uid],
        ["sellerId", "==", user.uid]
      ]),
      orderBy("createdAt", "desc")
    );
    const unsub = onSnapshot(q, (snap) => {
      setEvents(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, [user]);

  // Filter events for selected date
  const dateStr = selectedDate.toISOString().slice(0, 10);
  const dayEvents = events.filter(e => e.date === dateStr);

  // Google Maps loader
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || "", // Set your API key
  });

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 24 }}>
      <h1 style={{ color: '#d50032', fontWeight: 700, fontSize: 32, marginBottom: 24, textAlign: 'center' }}>My Calendar</h1>
      <Calendar value={selectedDate} onClickDay={setSelectedDate} />
      <div style={{ marginTop: 32 }}>
        <h2 style={{ color: '#d50032', fontSize: 24 }}>Events for {dateStr}</h2>
        {loading ? (
          <div>Loading events...</div>
        ) : dayEvents.length === 0 ? (
          <div style={{ color: '#888', fontSize: 16 }}>No events scheduled.</div>
        ) : (
          dayEvents.map(event => (
            <div key={event.id} style={{ background: '#fff', borderRadius: 10, boxShadow: '0 2px 8px #0001', padding: 18, marginBottom: 18 }}>
              <div style={{ fontWeight: 700, fontSize: 18 }}>{event.title}</div>
              <div style={{ fontSize: 15, color: '#444' }}>Time: {event.time}</div>
              <div style={{ fontSize: 15, color: '#444' }}>Location: {event.location}</div>
              {/* Google Map for location */}
              {isLoaded && (
                <div style={{ marginTop: 12 }}>
                  <GoogleMap
                    mapContainerStyle={{ width: '100%', height: '180px', borderRadius: 8 }}
                    center={{ lat: 40.508, lng: -88.991 }} // Placeholder: Milner Library
                    zoom={15}
                  >
                    <Marker position={{ lat: 40.508, lng: -88.991 }} />
                  </GoogleMap>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CalendarPage;
