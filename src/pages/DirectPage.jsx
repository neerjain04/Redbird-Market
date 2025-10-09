import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, addDoc, updateDoc, collection, onSnapshot, orderBy, query, serverTimestamp, getDoc } from "firebase/firestore";
import { db, auth } from "../services/firebase";
import ScheduleMeetButton from "../components/ScheduleMeetButton";
import { getUserById } from "../utils/userUtils";

function DirectPage() {
  // Location selection state
  const { threadId } = useParams();
  const [directs, setDirects] = useState([]);
  const [text, setText] = useState("");
  const [seller, setSeller] = useState(null);
  const user = auth.currentUser;

  // Fetch seller's info using userUtils for reliability/readability
  useEffect(() => {
    const fetchSeller = async () => {
      const threadRef = doc(db, "messages", threadId);
      const threadSnap = await import("firebase/firestore").then(firestore => firestore.getDoc(threadRef));
      if (threadSnap.exists()) {
        const data = threadSnap.data();
        const sellerUid = (data.participants || []).find(uid => uid !== user.uid);
        if (sellerUid) {
          const sellerObj = await getUserById(sellerUid);
          setSeller(sellerObj);
        }
      }
    };
    if (user && threadId) fetchSeller();
  }, [user, threadId]);

  // Listen for messages
  useEffect(() => {
    const directsRef = collection(db, "messages", threadId, "direct");
    const q = query(directsRef, orderBy("createdAt", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setDirects(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, [threadId]);

  // Send a new message
  const handleSend = async (e) => {
    e.preventDefault();
    if (text.trim() === "") return;

    try {
      // Ensure parent thread document exists before creating message
      const threadRef = doc(db, "messages", threadId);
      const threadSnap = await getDoc(threadRef);
      
      if (!threadSnap.exists()) {
        console.error("Thread document doesn't exist:", threadId);
        alert("Unable to send message. Please try refreshing the page.");
        return;
      }

      const directsRef = collection(db, "messages", threadId, "direct");
      await addDoc(directsRef, {
        senderId: user.uid,
        text,
        createdAt: serverTimestamp(),
      });

      // update parent doc with lastMessage + lastUpdated
      await updateDoc(threadRef, {
        lastMessage: text,
        lastUpdated: serverTimestamp(),
      });

      setText("");
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: '40px auto', padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 24 }}>
  <img src={seller?.profilePic || '/default-avatar.png'} alt="avatar" style={{ width: 60, height: 60, borderRadius: '50%', objectFit: 'cover', border: '2px solid #d50032', background: '#fafafa' }} />
        <div>
          <div style={{ color: '#d50032', fontWeight: 700, fontSize: 24 }}>{seller?.name || 'Seller'}</div>
        </div>
      </div>
      <div style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px #0001', padding: 24, minHeight: 350, maxHeight: 400, overflowY: 'auto', marginBottom: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {directs.length === 0 ? (
          <div style={{ color: '#888', textAlign: 'center', marginTop: 80 }}>No messages yet.</div>
        ) : (
          directs.map((msg, idx) => {
            const prev = directs[idx - 1];
            const showAvatar =
              msg.senderId !== user.uid &&
              (idx === 0 || prev.senderId !== msg.senderId);
            const isOtherUser = msg.senderId !== user.uid;
            return (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  justifyContent: isOtherUser ? 'flex-start' : 'flex-end',
                }}
              >
                {isOtherUser && (
                  <div style={{ width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {showAvatar ? (
                      <img src={seller?.profilePic || '/default-avatar.png'} alt="avatar" style={{ width: 24, height: 24, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #d50032', background: '#fafafa' }} />
                    ) : null}
                  </div>
                )}
                <span
                  style={{
                    display: 'inline-block',
                    padding: '10px 18px',
                    borderRadius: 18,
                    background: msg.senderId === user.uid ? '#d50032' : '#f1f1f1',
                    color: msg.senderId === user.uid ? '#fff' : '#222',
                    fontSize: 16,
                    maxWidth: 340,
                    wordBreak: 'break-word',
                    boxShadow: msg.senderId === user.uid ? '0 2px 8px #d5003233' : '0 2px 8px #0001',
                  }}
                >
                  {msg.text}
                </span>
              </div>
            );
          })
        )}
      </div>
      <form onSubmit={handleSend} style={{ display: 'flex', gap: 10, flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            type="text"
            placeholder="Type a message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{ flex: 1, padding: '12px 16px', borderRadius: 8, border: '1px solid #ccc', fontSize: 16 }}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend(e);
              }
            }}
          />
          <button type="submit" style={{ background: '#d50032', color: '#fff', border: 'none', borderRadius: 8, padding: '0 28px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>
            Send
          </button>
          <ScheduleMeetButton
            recipientId={seller?.id}
            tabIndex={-1}
          />
        </div>
      </form>
    </div>
  );
}

export default DirectPage;
