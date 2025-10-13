// Signup/Signup.jsx
// Refactored signup page with extracted components

import React from 'react';
import { styles } from './styles';
import { useSignupForm } from './useSignupForm';
import SignupForm from './SignupForm';

const Signup = () => {
  const {
    formData,
    updateField,
    validationErrors,
    loading,
    handleSignup,
    navigateToLogin
  } = useSignupForm();

  return (
    <div style={styles.container}>
      <div style={styles.formCard}>
        <h1 style={styles.title}>Create Account</h1>
        
        <SignupForm
          formData={formData}
          onFieldUpdate={updateField}
          validationErrors={validationErrors}
          loading={loading}
          onSubmit={handleSignup}
        />
        
        <p 
          style={styles.loginLink}
          onClick={navigateToLogin}
        >
          Already have an account? Log in here
        </p>
      </div>
    </div>
  );
};

export default Signup;