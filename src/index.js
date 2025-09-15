
// Entry point for the React application
import React from 'react';
import ReactDOM from 'react-dom/client';

// Import global styles
import './index.css';

// Import the main App component
import App from './App';

// Import performance reporting utility (optional)
import reportWebVitals from './reportWebVitals';

// Create the root element for React to render into
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the App component inside React.StrictMode for highlighting potential problems
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Optional: Measure and report web vitals for performance monitoring
// To log results, pass a function (e.g., reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
