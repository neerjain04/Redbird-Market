import React, { useState, useEffect } from "react";
import { auth, db } from "../services/firebase";
// Remove direct Firestore imports for event fetching
import Calendar from "react-calendar";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { fetchUserCalendarEvents } from "../utils/calendarUtils";
import CalendarCard from "../components/CalendarCard";

// CalendarPage: Shows user's scheduled events and lets them view details for each day
function CalendarPage() {
  const user = auth.currentUser;
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load events for the current user (buyer or seller) using calendarUtils
  useEffect(() => {
    async function loadEvents() {
      if (!user) return;
      setLoading(true);
      const userEvents = await fetchUserCalendarEvents(user.uid);
      setEvents(userEvents);
      setLoading(false);
    }
    loadEvents();
  }, [user]);

  // Filter events for selected date and only show accepted
  const dateStr = selectedDate.toISOString().slice(0, 10);
  const dayEvents = events.filter(e => e.date === dateStr && e.status === 'accepted');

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
            <CalendarCard key={event.id} event={event} />
          ))
        )}

      </div>
    </div>
  );
}

export default CalendarPage;
