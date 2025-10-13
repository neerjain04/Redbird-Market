import React from 'react';
import { useCalendarEvents } from './useCalendarEvents';
import CalendarView from './CalendarView';
import EventsList from './EventsList';
import { styles } from './styles';

const CalendarPage = () => {
  const {
    selectedDate,
    setSelectedDate,
    dayEvents,
    loading,
    dateStr
  } = useCalendarEvents();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Calendar</h1>
      
      <div style={styles.calendarSection}>
        <CalendarView 
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
        />
      </div>
      
      <div style={styles.eventsSection}>
        <h2 style={styles.eventsTitle}>Events for {dateStr}</h2>
        <EventsList 
          events={dayEvents}
          loading={loading}
          dateStr={dateStr}
        />
      </div>
    </div>
  );
};

export default CalendarPage;