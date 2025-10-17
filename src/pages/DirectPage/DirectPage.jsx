// src/pages/DirectPage/DirectPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { auth } from '../../services/firebase';
import { getUserById } from '../../utils/userUtils';
import { directPageStyles } from './styles';
import { useMessaging } from './useMessaging';
import ChatHeader from './ChatHeader';
import MessagesList from './MessagesList';
import MessageInput from './MessageInput';

const DirectPage = () => {
  const { threadId } = useParams();
  const user = auth.currentUser;
  const [currentUser, setCurrentUser] = useState(null);
  
  const {
    directs,
    seller,
    text,
    setText,
    handleSend
  } = useMessaging(threadId, user);

  // Fetch current user's profile
  useEffect(() => {
    const fetchCurrentUser = async () => {
      if (user?.uid) {
        const userData = await getUserById(user.uid);
        setCurrentUser(userData);
      }
    };
    fetchCurrentUser();
  }, [user]);

  return (
    <div style={directPageStyles.pageContainer}>
      <div style={directPageStyles.container}>
        <ChatHeader seller={seller} />
        
        <div style={directPageStyles.chatWindow}>
          <MessagesList 
            directs={directs} 
            currentUserId={user?.uid} 
            seller={seller}
            currentUser={currentUser}
          />
          
          <MessageInput 
            text={text}
            setText={setText}
            onSend={handleSend}
            seller={seller}
            currentUserId={user?.uid}
          />
        </div>
      </div>
    </div>
  );
};

export default DirectPage;