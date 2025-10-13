// src/pages/DirectPage/MessageBubble.jsx
import React from 'react';
import { directPageStyles } from './styles';

const MessageBubble = ({ 
  message, 
  isCurrentUser, 
  showAvatar, 
  seller 
}) => {
  const bubbleStyle = {
    ...directPageStyles.messageBubbleBase,
    ...(isCurrentUser ? directPageStyles.messageBubbleSent : directPageStyles.messageBubbleReceived)
  };

  const containerStyle = {
    ...directPageStyles.messageContainer,
    ...(isCurrentUser ? directPageStyles.messageContainerSent : directPageStyles.messageContainerReceived)
  };

  return (
    <div style={containerStyle}>
      {!isCurrentUser && (
        <div style={directPageStyles.messageAvatarContainer}>
          {showAvatar && (
            <img 
              src={seller?.profilePic || '/default-avatar.png'} 
              alt="avatar" 
              style={directPageStyles.messageAvatar}
            />
          )}
        </div>
      )}
      <div style={bubbleStyle}>
        {message.text}
      </div>
    </div>
  );
};

export default MessageBubble;