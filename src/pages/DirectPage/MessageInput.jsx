// src/pages/DirectPage/MessageInput.jsx
import React from 'react';
import { directPageStyles } from './styles';
import ScheduleMeetButton from '../../components/ScheduleMeetButton';

const MessageInput = ({ 
  text, 
  setText, 
  onSend, 
  seller 
}) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend(e);
    }
  };

  const handleInputFocus = (e) => {
    e.target.style.borderColor = directPageStyles.messageInput[':focus'].borderColor;
  };

  const handleInputBlur = (e) => {
    e.target.style.borderColor = directPageStyles.messageInput.border.split(' ')[2];
  };

  return (
    <form onSubmit={onSend} style={directPageStyles.inputForm}>
      <div style={directPageStyles.inputRow}>
        <input
          type="text"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={directPageStyles.messageInput}
          onKeyDown={handleKeyDown}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
        />
        <button 
          type="submit" 
          style={directPageStyles.sendButton}
        >
          Send
        </button>
        <ScheduleMeetButton
          recipientId={seller?.id}
          tabIndex={-1}
        />
      </div>
    </form>
  );
};

export default MessageInput;