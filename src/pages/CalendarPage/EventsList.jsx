import React from 'react';
import CalendarCard from '../../components/CalendarCard';
import { styles } from './styles';

const EventsList = ({ events, loading, dateStr }) => {
  if (loading) {
    return <div style={styles.loadingText}>Loading events...</div>;
  }

  if (events.length === 0) {
    return <div style={styles.emptyText}>No events scheduled.</div>;
  }

  return (
    <div>
      {events.map(event => (
        <CalendarCard key={event.id} event={event} />
      ))}
    </div>
  );
};

export default EventsList;