import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { db, auth } from "../services/firebase";

function Messages() {
  const [threads, setThreads] = useState([]);
  const [userInfos, setUserInfos] = useState({}); // { uid: { name, profilePic } }
  const navigate = useNavigate();
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "messages"),
      where("participants", "array-contains", user.uid),
      orderBy("lastUpdated", "desc")
    );
    const unsubscribe = onSnapshot(q, async (snapshot) => {
      const threads = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setThreads(threads);
      // Fetch other user info for each thread
      const otherUids = threads.map(t => (t.participants || []).find(uid => uid !== user.uid)).filter(Boolean);
      const uniqueUids = [...new Set(otherUids)];
      const infos = { ...userInfos };
      await Promise.all(uniqueUids.map(async (uid) => {
        if (!infos[uid]) {
          const snap = await import("firebase/firestore").then(firestore => firestore.getDoc(firestore.doc(db, "users", uid)));
          if (snap.exists()) infos[uid] = snap.data();
        }
      }));
      setUserInfos(infos);
    });
    return () => unsubscribe();
    // eslint-disable-next-line
  }, [user]);

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', padding: 24 }}>
      <h1 style={{ color: '#d50032', fontWeight: 700, fontSize: 32, marginBottom: 24 }}>My Messages</h1>
      {threads.length === 0 ? (
        <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px #0001', padding: 32, textAlign: 'center', color: '#888' }}>
          <p style={{ fontSize: 18 }}>No conversations yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {threads.map((t) => {
            const otherUid = (t.participants || []).find(uid => uid !== user.uid);
            const info = userInfos[otherUid] || {};
            return (
              <div
                key={t.id}
                onClick={() => navigate(`/direct/${t.id}`)}
                style={{
                  background: '#fff',
                  borderRadius: 12,
                  boxShadow: '0 2px 8px #0001',
                  padding: '20px 28px',
                  cursor: 'pointer',
                  borderLeft: '6px solid #d50032',
                  transition: 'box-shadow 0.2s',
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 18,
                }}
                onMouseOver={e => e.currentTarget.style.boxShadow = '0 4px 16px #0002'}
                onMouseOut={e => e.currentTarget.style.boxShadow = '0 2px 8px #0001'}
              >
                <img src={info.profilePic || '/default-avatar.png'} alt="avatar" style={{ width: 54, height: 54, borderRadius: '50%', objectFit: 'cover', border: '2px solid #d50032', background: '#fafafa' }} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#d50032' }}>{info.name || 'User'}</div>
                  <div style={{ color: '#444', fontSize: 15 }}>
                    <span style={{ fontWeight: 500 }}>Last message:</span> {t.lastMessage || <span style={{ color: '#aaa' }}>No messages yet</span>}
                  </div>
                  <div style={{ color: '#888', fontSize: 13 }}>Updated: {t.lastUpdated?.toDate ? t.lastUpdated.toDate().toLocaleString() : ''}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Messages;
