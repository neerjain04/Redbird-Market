import React from 'react';
import Calendar from 'react-calendar';

const CalendarView = ({ selectedDate, onDateSelect }) => {
  return (
    <Calendar 
      value={selectedDate} 
      onClickDay={onDateSelect} 
    />
  );
};

export default CalendarView;