import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, addDoc, updateDoc, collection, onSnapshot, orderBy, query, serverTimestamp, getDoc } from "firebase/firestore";
import { db, auth } from "../services/firebase";
import ScheduleMeetButton from "../components/ScheduleMeetButton";
import { getUserById } from "../utils/userUtils";
import { COLORS, LAYOUT, TYPOGRAPHY, BUTTON_STYLES, CARD_STYLES, PAGE_STYLES } from "../constants";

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
    <div style={PAGE_STYLES.container}>
      <div style={PAGE_STYLES.content}>
        {/* Chat Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: LAYOUT.spacing.lg,
          marginBottom: LAYOUT.spacing.xl,
          paddingBottom: LAYOUT.spacing.lg,
          borderBottom: `2px solid ${COLORS.border}`
        }}>
          <img 
            src={seller?.profilePic || '/default-avatar.png'} 
            alt="avatar" 
            style={{
              width: '60px',
              height: '60px',
              borderRadius: LAYOUT.borderRadius.full,
              objectFit: 'cover',
              border: `3px solid ${COLORS.primary}`,
              backgroundColor: COLORS.grayLight
            }} 
          />
          <div>
            <h2 style={{
              ...TYPOGRAPHY.heading2,
              color: COLORS.primary,
              marginBottom: LAYOUT.spacing.xs
            }}>
              {seller?.name || 'Seller'}
            </h2>
          </div>
        </div>

        {/* Messages Container */}
        <div style={{
          ...CARD_STYLES.base,
          padding: CARD_STYLES.padding.lg,
          minHeight: '400px',
          maxHeight: '500px',
          overflowY: 'auto',
          marginBottom: LAYOUT.spacing.lg,
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.spacing.md
        }}>
          {directs.length === 0 ? (
            <div style={{
              textAlign: 'center',
              color: COLORS.text.secondary,
              marginTop: LAYOUT.spacing.xxxl,
              ...TYPOGRAPHY.body
            }}>
              No messages yet. Start the conversation!
            </div>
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
                  alignItems: 'center',
                  gap: LAYOUT.spacing.sm,
                  justifyContent: isOtherUser ? 'flex-start' : 'flex-end',
                  margin: `${LAYOUT.spacing.xs} 0`
                }}
              >
                {isOtherUser && (
                  <div style={{
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {showAvatar ? (
                      <img 
                        src={seller?.profilePic || '/default-avatar.png'} 
                        alt="avatar" 
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: LAYOUT.borderRadius.full,
                          objectFit: 'cover',
                          border: `2px solid ${COLORS.primary}`,
                          backgroundColor: COLORS.grayLight
                        }} 
                      />
                    ) : null}
                  </div>
                )}
                <div
                  style={{
                    display: 'inline-block',
                    padding: '12px 18px',
                    borderRadius: '18px',
                    backgroundColor: msg.senderId === user.uid ? COLORS.primary : COLORS.grayLight,
                    color: msg.senderId === user.uid ? COLORS.white : COLORS.text.primary,
                    ...TYPOGRAPHY.body,
                    fontSize: '14px',
                    maxWidth: '60%',
                    wordBreak: 'break-word',
                    boxShadow: msg.senderId === user.uid ? COLORS.shadow : '0 2px 8px rgba(0,0,0,0.05)',
                  }}
                >
                  {msg.text}
                </div>
              </div>
            );
          })
        )}
      </div>
        {/* Message Input Form */}
        <form onSubmit={handleSend} style={{
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.spacing.md
        }}>
          <div style={{
            display: 'flex',
            gap: LAYOUT.spacing.md,
            alignItems: 'center'
          }}>
            <input
              type="text"
              placeholder="Type a message..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              style={{
                flex: 1,
                padding: '12px 16px',
                borderRadius: LAYOUT.borderRadius.md,
                border: `2px solid ${COLORS.border}`,
                fontSize: '16px',
                outline: 'none',
                transition: 'border-color 0.2s',
                '&:focus': {
                  borderColor: COLORS.primary
                }
              }}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
            />
            <button 
              type="submit" 
              style={{
                ...BUTTON_STYLES.primary,
                padding: '12px 24px'
              }}
            >
              Send
            </button>
            <ScheduleMeetButton
              recipientId={seller?.id}
              tabIndex={-1}
            />
          </div>
        </form>
      </div>
    </div>
  );
}

export default DirectPage;
