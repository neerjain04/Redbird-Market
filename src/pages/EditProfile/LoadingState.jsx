import React from 'react';
import { LOADING_STYLES } from '../../constants';

const LoadingState = () => {
  return (
    <div style={LOADING_STYLES.container}>
      <div style={LOADING_STYLES.spinner}></div>
      <div style={LOADING_STYLES.text}>Loading your profile...</div>
    </div>
  );
};

export default LoadingState;