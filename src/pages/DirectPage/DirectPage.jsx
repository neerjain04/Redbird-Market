// src/pages/DirectPage/DirectPage.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { auth } from '../../services/firebase';
import { directPageStyles } from './styles';
import { useMessaging } from './useMessaging';
import ChatHeader from './ChatHeader';
import MessagesList from './MessagesList';
import MessageInput from './MessageInput';

const DirectPage = () => {
  const { threadId } = useParams();
  const user = auth.currentUser;
  
  const {
    directs,
    seller,
    text,
    setText,
    handleSend
  } = useMessaging(threadId, user);

  return (
    <div style={directPageStyles.container}>
      <div style={directPageStyles.content}>
        <ChatHeader seller={seller} />
        
        <MessagesList 
          directs={directs} 
          currentUserId={user?.uid} 
          seller={seller} 
        />
        
        <MessageInput 
          text={text}
          setText={setText}
          onSend={handleSend}
          seller={seller}
        />
      </div>
    </div>
  );
};

export default DirectPage;