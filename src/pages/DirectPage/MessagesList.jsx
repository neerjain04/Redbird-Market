// src/pages/DirectPage/MessagesList.jsx
import React from 'react';
import { directPageStyles } from './styles';
import MessageBubble from './MessageBubble';

const MessagesList = ({ directs, currentUserId, seller }) => {
  if (directs.length === 0) {
    return (
      <div style={directPageStyles.messagesContainer}>
        <div style={directPageStyles.emptyState}>
          No messages yet. Start the conversation!
        </div>
      </div>
    );
  }

  return (
    <div style={directPageStyles.messagesContainer}>
      {directs.map((message, index) => {
        const previousMessage = directs[index - 1];
        const isCurrentUser = message.senderId === currentUserId;
        const showAvatar = !isCurrentUser && (
          index === 0 || previousMessage.senderId !== message.senderId
        );

        return (
          <MessageBubble
            key={message.id}
            message={message}
            isCurrentUser={isCurrentUser}
            showAvatar={showAvatar}
            seller={seller}
          />
        );
      })}
    </div>
  );
};

export default MessagesList;