import React, { useEffect, useState } from 'react';
import { auth, db } from '../services/firebase';
import { collection, addDoc, serverTimestamp, getDocs, query, orderBy, limit, deleteDoc, doc } from 'firebase/firestore';
import { storage } from '../services/firebase';
import { ref as storageRef, uploadString, deleteObject, getDownloadURL } from 'firebase/storage';

export default function DebugFirebase() {
  const [info, setInfo] = useState({});
  const [writeResult, setWriteResult] = useState(null);
  const [listingSample, setListingSample] = useState([]);
  const [error, setError] = useState('');
  const [listingWriteTest, setListingWriteTest] = useState(null);
  const [lastErrorDetail, setLastErrorDetail] = useState(null);
  const [storageTest, setStorageTest] = useState(null);

  async function runDiagnostics() {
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
          // test write to diagnostics collection
          const ref = await addDoc(collection(db, 'diagnostics'), {
            createdAt: serverTimestamp(),
            by: user.uid,
            type: 'connectivity-check'
          });
          setWriteResult(ref.id);
        } catch (wErr) {
          setWriteResult(null);
          // Re-throw so outer catch sets error message
          throw wErr;
        }
      }

      // sample listings
      const snap = await getDocs(query(collection(db, 'listings'), orderBy('createdAt','desc'), limit(3)));
      setListingSample(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) {
      console.error(e);
      let msg = e.message || 'Diagnostic failed';
      if (/Missing or insufficient permissions/i.test(msg)) {
        msg += ' -> Firestore rules blocked the test write to collection "diagnostics". You can temporarily allow it for debugging or remove the write test.';
      }
      setError(msg);
      setLastErrorDetail({ name: e.name, code: e.code, stack: e.stack?.split('\n').slice(0,4).join('\n') });
    }
  }

  // Creates a temporary listing to prove Firestore write capability, then deletes it.
  async function testListingLifecycle() {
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
      setListingWriteTest(`Success: created and deleted listing ${tempRef.id}. If marketplace still empty, no user-created listings exist yet.`);
    } catch (e) {
      console.error('Listing test failed', e);
      let msg = e.message || 'Listing test failed';
      if (/Missing or insufficient permissions/i.test(msg)) {
        msg += ' (Rule rejection — recheck listings create conditions: required keys & createdBy match)';
      }
      setListingWriteTest(msg);
      setLastErrorDetail({ name: e.name, code: e.code, stack: e.stack?.split('\n').slice(0,4).join('\n') });
    }
  }

  // Simple storage test: upload tiny text blob then delete it
  async function testStorage() {
    setStorageTest('Running storage test...');
    try {
      const user = auth.currentUser;
      if (!user) { setStorageTest('No user signed in.'); return; }
      const path = `diagnostics/storage/${user.uid}/ping-${Date.now()}.txt`;
      const objRef = storageRef(storage, path);
      await uploadString(objRef, 'ping');
      const url = await getDownloadURL(objRef);
      await deleteObject(objRef);
      setStorageTest(`Success: uploaded & deleted object. URL was ${url.split('?')[0]}`);
    } catch (e) {
      console.error('Storage test failed', e);
      setStorageTest((e.code ? e.code+': ' : '') + (e.message || 'Storage test failed'));
    }
  }

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(() => {
      // Re-run when auth state resolves if initial call happened before user loaded
      runDiagnostics();
    });
    runDiagnostics();
    return () => unsub();
  }, []);

  return (
    <div style={{maxWidth:720, margin:'40px auto', fontFamily:'Segoe UI, Arial'}}>
      <h1 style={{color:'#d50032'}}>Firebase Debug</h1>
      <button onClick={runDiagnostics} style={{padding:'8px 16px', marginBottom:16}}>Re-run</button>
  <button onClick={testListingLifecycle} style={{padding:'8px 16px', marginBottom:16, marginLeft:12}}>Test Listing Write/Delete</button>
  <button onClick={testStorage} style={{padding:'8px 16px', marginBottom:16, marginLeft:12}}>Test Storage</button>
      {error && <div style={{color:'#d50032', fontWeight:600}}>{error}</div>}
      <pre style={{background:'#111', color:'#0f0', padding:16, borderRadius:8, overflowX:'auto'}}>
{JSON.stringify(info, null, 2)}
      </pre>
  <h3>Test Write Result</h3>
  <p>{writeResult ? `Doc ID: ${writeResult}` : 'No write (either not logged in yet OR blocked by rules)'}</p>
      <h3>Recent Listings (max 3)</h3>
      <pre style={{background:'#222', color:'#fff', padding:16, borderRadius:8, overflowX:'auto'}}>
{JSON.stringify(listingSample, null, 2)}
      </pre>
      {listingWriteTest && (
        <div style={{marginTop:12, fontSize:14, color:'#333'}}>
          <strong>Listing Write Test:</strong> {listingWriteTest}
        </div>
      )}
      {storageTest && (
        <div style={{marginTop:8, fontSize:14, color:'#333'}}>
          <strong>Storage Test:</strong> {storageTest}
        </div>
      )}
      {lastErrorDetail && (
        <pre style={{background:'#330', color:'#fdb', padding:12, borderRadius:6, marginTop:12}}>
{JSON.stringify(lastErrorDetail, null, 2)}
        </pre>
      )}
      {!error && !listingWriteTest && (
        <p style={{fontSize:12, color:'#888'}}>If writes hang: disable VPN/ad-block for firebase.googleapis.com or switch network. We forced long-polling; reload once.</p>
      )}
      <p style={{fontSize:12, color:'#666'}}>This page is safe to keep but consider removing in production later. If diagnostics writes are blocked, either add a temporary rule or remove the write portion.</p>
    </div>
  );
}
