// useDebugFirebase.js
// Custom hook for managing Firebase debug operations and state

import { useState, useEffect } from 'react';
import { auth, db, storage } from '../../services/firebase';
import { 
  collection, 
  addDoc, 
  serverTimestamp, 
  getDocs, 
  query, 
  orderBy, 
  limit, 
  deleteDoc, 
  doc 
} from 'firebase/firestore';
import { 
  ref as storageRef, 
  uploadString, 
  deleteObject, 
  getDownloadURL 
} from 'firebase/storage';

const useDebugFirebase = () => {
  const [info, setInfo] = useState({});
  const [writeResult, setWriteResult] = useState(null);
  const [listingSample, setListingSample] = useState([]);
  const [error, setError] = useState('');
  const [listingWriteTest, setListingWriteTest] = useState(null);
  const [lastErrorDetail, setLastErrorDetail] = useState(null);
  const [storageTest, setStorageTest] = useState(null);

  // Main diagnostics function
  const runDiagnostics = async () => {
    setError('');
    try {
      const user = auth.currentUser;
      const base = {
        userUid: user?.uid || null,
        email: user?.email || null,
        emailVerified: user?.emailVerified || false,
        providerData: user?.providerData?.map(p => p.providerId) || [],
        firebaseConfig: {
          apiKey: auth.app.options.apiKey,
          projectId: auth.app.options.projectId,
          authDomain: auth.app.options.authDomain,
          storageBucket: auth.app.options.storageBucket
        },
        navigatorOnline: navigator.onLine,
        persistence: auth._persistenceManager ? 'configured' : 'unknown',
        userAgent: navigator.userAgent,
        firestoreSDK: 'n/a'
      };
      setInfo(base);

      if (user) {
        try {
          // Test write to diagnostics collection
          const ref = await addDoc(collection(db, 'diagnostics'), {
            createdAt: serverTimestamp(),
            by: user.uid,
            type: 'connectivity-check'
          });
          setWriteResult(ref.id);
        } catch (wErr) {
          setWriteResult(null);
          throw wErr;
        }
      }

      // Sample listings
      const snap = await getDocs(
        query(collection(db, 'listings'), orderBy('createdAt', 'desc'), limit(3))
      );
      setListingSample(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) {
      console.error(e);
      let msg = e.message || 'Diagnostic failed';
      if (/Missing or insufficient permissions/i.test(msg)) {
        msg += ' -> Firestore rules blocked the test write to collection "diagnostics". You can temporarily allow it for debugging or remove the write test.';
      }
      setError(msg);
      setLastErrorDetail({
        name: e.name,
        code: e.code,
        stack: e.stack?.split('\n').slice(0, 4).join('\n')
      });
    }
  };

  // Test listing lifecycle (create and delete)
  const testListingLifecycle = async () => {
    setListingWriteTest('Running listing write/delete test...');
    try {
      const user = auth.currentUser;
      if (!user) {
        setListingWriteTest('No user signed in.');
        return;
      }

      // Minimal valid listing per security rules
      const tempRef = await addDoc(collection(db, 'listings'), {
        title: '__debug__ temp listing',
        description: 'temporary debug listing',
        price: 0,
        category: 'debug',
        createdBy: user.uid,
        createdAt: serverTimestamp(),
        images: [],
        debug: true
      });

      setListingWriteTest(`Created temp listing ${tempRef.id}; attempting delete...`);
      await deleteDoc(doc(db, 'listings', tempRef.id));
      setListingWriteTest(
        `Success: created and deleted listing ${tempRef.id}. If marketplace still empty, no user-created listings exist yet.`
      );
    } catch (e) {
      console.error('Listing test failed', e);
      let msg = e.message || 'Listing test failed';
      if (/Missing or insufficient permissions/i.test(msg)) {
        msg += ' (Rule rejection — recheck listings create conditions: required keys & createdBy match)';
      }
      setListingWriteTest(msg);
      setLastErrorDetail({
        name: e.name,
        code: e.code,
        stack: e.stack?.split('\n').slice(0, 4).join('\n')
      });
    }
  };

  // Test Firebase Storage
  const testStorage = async () => {
    setStorageTest('Running storage test...');
    try {
      const user = auth.currentUser;
      if (!user) {
        setStorageTest('No user signed in.');
        return;
      }

      const path = `diagnostics/storage/${user.uid}/ping-${Date.now()}.txt`;
      const objRef = storageRef(storage, path);
      await uploadString(objRef, 'ping');
      const url = await getDownloadURL(objRef);
      await deleteObject(objRef);
      setStorageTest(`Success: uploaded & deleted object. URL was ${url.split('?')[0]}`);
    } catch (e) {
      console.error('Storage test failed', e);
      setStorageTest((e.code ? e.code + ': ' : '') + (e.message || 'Storage test failed'));
    }
  };

  // Set up auth state listener and run initial diagnostics
  useEffect(() => {
    const unsub = auth.onAuthStateChanged(() => {
      // Re-run when auth state resolves if initial call happened before user loaded
      runDiagnostics();
    });

    runDiagnostics();
    return () => unsub();
  }, []);

  return {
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
  };
};

export default useDebugFirebase;