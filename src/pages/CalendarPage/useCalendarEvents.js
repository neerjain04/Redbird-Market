import { useState, useEffect } from 'react';
import { auth } from '../../services/firebase';
import { fetchUserCalendarEvents } from '../../utils/calendarUtils';

export const useCalendarEvents = () => {
  const user = auth.currentUser;
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load events for the current user (buyer or seller) using calendarUtils
  useEffect(() => {
    const loadEvents = async () => {
      if (!user) return;
      
      setLoading(true);
      try {
        const userEvents = await fetchUserCalendarEvents(user.uid);
        setEvents(userEvents);
      } catch (error) {
        console.error('Error loading calendar events:', error);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, [user]);

  // Filter events for selected date and only show accepted
  const dateStr = selectedDate.toISOString().slice(0, 10);
  const dayEvents = events.filter(e => e.date === dateStr && e.status === 'accepted');

  return {
    user,
    selectedDate,
    setSelectedDate,
    events,
    dayEvents,
    loading,
    dateStr
  };
};