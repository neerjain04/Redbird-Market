// SignupPrompt.jsx
// Component for prompting users to create an account

import React from 'react';
import { styles } from './styles';

const SignupPrompt = ({ onNavigateToSignup }) => {
  return (
    <p style={styles.signupPrompt}>
      Don't have an account?{' '}
      <span
        style={styles.signupLink}
        onClick={onNavigateToSignup}
      >
        Create new account
      </span>
    </p>
  );
};

export default SignupPrompt;