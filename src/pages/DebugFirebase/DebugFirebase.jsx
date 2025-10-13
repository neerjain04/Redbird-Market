// DebugFirebase.jsx
// Main component for Firebase debugging and diagnostics

import React from 'react';
import { styles } from './styles';
import useDebugFirebase from './useDebugFirebase';
import TestButtons from './TestButtons';
import ErrorDisplay from './ErrorDisplay';
import DiagnosticsSection from './DiagnosticsSection';
import TestResults from './TestResults';

const DebugFirebase = () => {
  const {
    info,
    writeResult,
    listingSample,
    error,
    listingWriteTest,
    lastErrorDetail,
    storageTest,
    runDiagnostics,
    testListingLifecycle,
    testStorage
  } = useDebugFirebase();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Firebase Debug</h1>
      
      <TestButtons
        onRunDiagnostics={runDiagnostics}
        onTestListing={testListingLifecycle}
        onTestStorage={testStorage}
      />
      
      <ErrorDisplay 
        error={error} 
        lastErrorDetail={lastErrorDetail} 
      />
      
      <DiagnosticsSection info={info} />
      
      <TestResults
        writeResult={writeResult}
        listingSample={listingSample}
        listingWriteTest={listingWriteTest}
        storageTest={storageTest}
        error={error}
      />
      
      <p style={styles.disclaimer}>
        This page is safe to keep but consider removing in production later. 
        If diagnostics writes are blocked, either add a temporary rule or remove the write portion.
      </p>
    </div>
  );
};

export default DebugFirebase;