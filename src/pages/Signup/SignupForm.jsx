// Signup/SignupForm.jsx
// Component for the signup form with validation

import React from 'react';
import { styles } from './styles';

const SignupForm = ({ 
  formData, 
  onFieldUpdate, 
  validationErrors, 
  loading, 
  onSubmit 
}) => {
  const handleInputChange = (field) => (e) => {
    onFieldUpdate(field, e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      <div style={styles.nameInputsContainer}>
        <div style={{ flex: 1 }}>
          <input
            type="text"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleInputChange('firstName')}
            style={{
              ...styles.nameInput,
              borderColor: validationErrors.firstName ? styles.validationMessage.color : styles.nameInput.borderColor
            }}
            disabled={loading}
            required
          />
          {validationErrors.firstName && (
            <div style={styles.validationMessage}>
              {validationErrors.firstName}
            </div>
          )}
        </div>
        
        <div style={{ flex: 1 }}>
          <input
            type="text"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleInputChange('lastName')}
            style={{
              ...styles.nameInput,
              borderColor: validationErrors.lastName ? styles.validationMessage.color : styles.nameInput.borderColor
            }}
            disabled={loading}
            required
          />
          {validationErrors.lastName && (
            <div style={styles.validationMessage}>
              {validationErrors.lastName}
            </div>
          )}
        </div>
      </div>

      <div style={{ width: '100%', maxWidth: '400px' }}>
        <input
          type="email"
          placeholder="ISU Email (@ilstu.edu)"
          value={formData.email}
          onChange={handleInputChange('email')}
          style={{
            ...styles.input,
            borderColor: validationErrors.email ? styles.validationMessage.color : styles.input.borderColor
          }}
          disabled={loading}
          required
        />
        {validationErrors.email && (
          <div style={styles.validationMessage}>
            {validationErrors.email}
          </div>
        )}
      </div>

      <div style={{ width: '100%', maxWidth: '400px' }}>
        <input
          type="password"
          placeholder="Password (8+ chars with number)"
          value={formData.password}
          onChange={handleInputChange('password')}
          style={{
            ...styles.input,
            borderColor: validationErrors.password ? styles.validationMessage.color : styles.input.borderColor
          }}
          disabled={loading}
          required
        />
        {validationErrors.password && (
          <div style={styles.validationMessage}>
            {validationErrors.password}
          </div>
        )}
      </div>

      <div style={{ width: '100%', maxWidth: '400px' }}>
        <input
          type="password"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleInputChange('confirmPassword')}
          style={{
            ...styles.input,
            borderColor: validationErrors.confirmPassword ? styles.validationMessage.color : styles.input.borderColor
          }}
          disabled={loading}
          required
        />
        {validationErrors.confirmPassword && (
          <div style={styles.validationMessage}>
            {validationErrors.confirmPassword}
          </div>
        )}
      </div>

      {validationErrors.general && (
        <div style={styles.validationMessage}>
          {validationErrors.general}
        </div>
      )}

      <button
        type="submit"
        style={{
          ...styles.submitButton,
          opacity: loading ? 0.6 : 1,
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
        disabled={loading}
      >
        {loading ? 'Creating Account...' : 'Sign Up'}
      </button>
    </form>
  );
};

export default SignupForm;