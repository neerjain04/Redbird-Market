// src/pages/DirectPage/ChatHeader.jsx
import React from 'react';
import { directPageStyles } from './styles';

const ChatHeader = ({ seller }) => {
  return (
    <div style={directPageStyles.chatHeader}>
      <img 
        src={seller?.profilePic || '/default-avatar.png'} 
        alt="avatar" 
        style={directPageStyles.sellerAvatar}
      />
      <div style={directPageStyles.sellerInfo}>
        <h2 style={directPageStyles.sellerName}>
          {seller?.name || 'Seller'}
        </h2>
      </div>
    </div>
  );
};

export default ChatHeader;