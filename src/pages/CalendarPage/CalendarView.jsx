import React from 'react';
import Calendar from 'react-calendar';
import { COLORS, LAYOUT } from '../../constants';
import 'react-calendar/dist/Calendar.css';

const calendarStyles = `
  .react-calendar {
    width: 100%;
    border: none;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  }
  
  .react-calendar__navigation {
    display: flex;
    height: 60px;
    margin-bottom: ${LAYOUT.spacing.md}px;
    background: linear-gradient(135deg, ${COLORS.primary} 0%, #9d0d1d 100%);
    border-radius: 12px;
  }
  
  .react-calendar__navigation button {
    color: white;
    font-size: 18px;
    font-weight: 600;
    min-width: 44px;
    background: none;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .react-calendar__navigation button:enabled:hover,
  .react-calendar__navigation button:enabled:focus {
    background-color: rgba(255, 255, 255, 0.15);
  }
  
  .react-calendar__navigation button:disabled {
    background-color: transparent;
    color: rgba(255, 255, 255, 0.5);
  }
  
  .react-calendar__month-view__weekdays {
    text-align: center;
    text-transform: uppercase;
    font-weight: 700;
    font-size: 12px;
    color: ${COLORS.text.secondary};
    padding: ${LAYOUT.spacing.sm}px 0;
  }
  
  .react-calendar__month-view__weekdays__weekday {
    padding: ${LAYOUT.spacing.sm}px;
  }
  
  .react-calendar__tile {
    max-width: 100%;
    padding: ${LAYOUT.spacing.md}px;
    background: none;
    text-align: center;
    line-height: 24px;
    font-size: 15px;
    border-radius: 8px;
    transition: all 0.2s ease;
    cursor: pointer;
    border: 2px solid transparent;
  }
  
  .react-calendar__tile:enabled:hover,
  .react-calendar__tile:enabled:focus {
    background-color: ${COLORS.primary}10;
    border-color: ${COLORS.primary}30;
  }
  
  .react-calendar__tile--now {
    background: ${COLORS.primary}08;
    border-color: ${COLORS.primary}30;
    font-weight: 600;
  }
  
  .react-calendar__tile--now:enabled:hover,
  .react-calendar__tile--now:enabled:focus {
    background: ${COLORS.primary}15;
    border-color: ${COLORS.primary}50;
  }
  
  .react-calendar__tile--active {
    background: ${COLORS.primary} !important;
    color: white !important;
    font-weight: 700;
    border-color: ${COLORS.primary} !important;
  }
  
  .react-calendar__tile--active:enabled:hover,
  .react-calendar__tile--active:enabled:focus {
    background: #9d0d1d !important;
    border-color: #9d0d1d !important;
  }
  
  .react-calendar__month-view__days__day--neighboringMonth {
    color: ${COLORS.text.muted};
    opacity: 0.5;
  }
  
  .react-calendar__year-view .react-calendar__tile,
  .react-calendar__decade-view .react-calendar__tile,
  .react-calendar__century-view .react-calendar__tile {
    padding: ${LAYOUT.spacing.lg}px;
  }
`;

const CalendarView = ({ selectedDate, onDateSelect }) => {
  return (
    <>
      <style>{calendarStyles}</style>
      <Calendar 
        value={selectedDate} 
        onClickDay={onDateSelect}
        locale="en-US"
      />
    </>
  );
};

export default CalendarView;