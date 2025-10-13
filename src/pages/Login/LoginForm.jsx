// LoginForm.jsx
// Form component for email and password input

import React from 'react';
import { styles } from './styles';

const LoginForm = ({ 
  email, 
  setEmail, 
  password, 
  setPassword, 
  onSubmit, 
  loggingIn 
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  const buttonStyle = {
    ...styles.loginButton,
    ...(loggingIn ? styles.loginButtonDisabled : styles.loginButtonEnabled)
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="email"
          placeholder="ISU Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />
      </div>
      
      <div>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />
      </div>
      
      <button 
        type="submit"
        disabled={loggingIn}
        style={buttonStyle}
      >
        {loggingIn ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
};

export default LoginForm;