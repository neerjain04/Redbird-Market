// src/pages/DirectPage/useMessaging.js
import { useEffect, useState } from 'react';
import { 
  doc, 
  addDoc, 
  updateDoc, 
  collection, 
  onSnapshot, 
  orderBy, 
  query, 
  serverTimestamp, 
  getDoc 
} from 'firebase/firestore';
import { db } from '../../services/firebase';
import { getUserById } from '../../utils/userUtils';

export const useMessaging = (threadId, user) => {
  const [directs, setDirects] = useState([]);
  const [seller, setSeller] = useState(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch seller info
  useEffect(() => {
    const fetchSeller = async () => {
      setLoading(true);
      try {
        const threadRef = doc(db, 'messages', threadId);
        const threadSnap = await getDoc(threadRef);
        
        if (threadSnap.exists()) {
          const data = threadSnap.data();
          const sellerUid = (data.participants || []).find(uid => uid !== user.uid);
          
          if (sellerUid) {
            const sellerObj = await getUserById(sellerUid);
            setSeller(sellerObj);
          }
        }
      } catch (error) {
        console.error('Error fetching seller:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user && threadId) {
      fetchSeller();
    }
  }, [user, threadId]);

  // Listen for messages
  useEffect(() => {
    if (!threadId) return;

    const directsRef = collection(db, 'messages', threadId, 'direct');
    const q = query(directsRef, orderBy('createdAt', 'asc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setDirects(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [threadId]);

  // Send message
  const handleSend = async (e) => {
    e.preventDefault();
    if (text.trim() === '') return;

    try {
      // Ensure parent thread document exists before creating message
      const threadRef = doc(db, 'messages', threadId);
      const threadSnap = await getDoc(threadRef);
      
      if (!threadSnap.exists()) {
        console.error('Thread document doesn\'t exist:', threadId);
        alert('Unable to send message. Please try refreshing the page.');
        return;
      }

      const directsRef = collection(db, 'messages', threadId, 'direct');
      await addDoc(directsRef, {
        senderId: user.uid,
        text,
        createdAt: serverTimestamp(),
      });

      // Update parent doc with lastMessage + lastUpdated + lastMessageSender
      await updateDoc(threadRef, {
        lastMessage: text,
        lastMessageSender: user.uid, // Track who sent the last message
        lastUpdated: serverTimestamp(),
        // Only the sender has read the message initially
        // Other participants need to read it to be added to readBy
        readBy: [user.uid], // Sender has read their own message
      });

      setText('');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Unable to send message. Please check your connection and try again.');
    }
  };

  return {
    directs,
    seller,
    text,
    setText,
    handleSend,
    loading
  };
};