// Login.jsx
// Main login component with authentication functionality

import React from 'react';
import { styles } from './styles';
import useLogin from './useLogin';
import LoginForm from './LoginForm';
import ErrorDisplay from './ErrorDisplay';
import UnverifiedEmailSection from './UnverifiedEmailSection';
import SignupPrompt from './SignupPrompt';

const Login = () => {
  const {
    email,
    setEmail,
    password,
    setPassword,
    unverifiedUser,
    errorMsg,
    cooldown,
    loggingIn,
    handleLogin,
    resendVerification,
    navigateToSignup
  } = useLogin();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Login</h1>
      
      <LoginForm
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        onSubmit={handleLogin}
        loggingIn={loggingIn}
      />
      
      <ErrorDisplay errorMsg={errorMsg} />
      
      <UnverifiedEmailSection
        unverifiedUser={unverifiedUser}
        onResendVerification={resendVerification}
        cooldown={cooldown}
      />
      
      <SignupPrompt onNavigateToSignup={navigateToSignup} />
    </div>
  );
};

export default Login;