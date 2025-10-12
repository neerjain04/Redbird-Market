import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { db, auth } from "../services/firebase";
import { COLORS, LAYOUT, TYPOGRAPHY, PAGE_STYLES, CARD_STYLES } from "../constants";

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
    <div style={PAGE_STYLES.container}>
      <div style={PAGE_STYLES.header}>
        <h1 style={TYPOGRAPHY.heading1}>My Messages</h1>
      </div>
      <div style={PAGE_STYLES.content}>
        {threads.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: LAYOUT.spacing.xxxl,
            color: COLORS.text.secondary
          }}>
            <p style={{ fontSize: '18px' }}>No conversations yet. Start messaging by contacting sellers!</p>
          </div>
        ) : (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: LAYOUT.spacing.lg
          }}>
            {threads.map((t) => {
              const otherUid = (t.participants || []).find(uid => uid !== user.uid);
              const info = userInfos[otherUid] || {};
              return (
                <div
                  key={t.id}
                  onClick={() => navigate(`/direct/${t.id}`)}
                  style={{
                    ...CARD_STYLES.base,
                    padding: CARD_STYLES.padding.lg,
                    cursor: 'pointer',
                    borderLeft: `6px solid ${COLORS.primary}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: LAYOUT.spacing.lg,
                    '&:hover': CARD_STYLES.hover
                  }}
                >
                  <img 
                    src={info.profilePic || '/default-avatar.png'} 
                    alt="avatar" 
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: LAYOUT.borderRadius.full,
                      objectFit: 'cover',
                      border: `2px solid ${COLORS.primary}`,
                      backgroundColor: COLORS.grayLight
                    }} 
                  />
                  <div style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: LAYOUT.spacing.xs
                  }}>
                    <div style={{
                      ...TYPOGRAPHY.heading3,
                      fontSize: '18px',
                      color: COLORS.primary,
                      marginBottom: 0
                    }}>
                      {info.name || 'User'}
                    </div>
                    <div style={{
                      ...TYPOGRAPHY.body,
                      color: COLORS.text.secondary,
                      fontSize: '14px',
                      marginBottom: LAYOUT.spacing.xs
                    }}>
                      <span style={{ fontWeight: '500' }}>Last message:</span> {t.lastMessage || <span style={{ color: COLORS.text.muted }}>No messages yet</span>}
                    </div>
                    <div style={{
                      ...TYPOGRAPHY.caption,
                      color: COLORS.text.muted,
                      fontSize: '12px'
                    }}>
                      Updated: {t.lastUpdated?.toDate ? t.lastUpdated.toDate().toLocaleString() : ''}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Messages;
