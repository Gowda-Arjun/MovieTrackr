import React, { useState } from 'react';
import './friends.css';

const Friends = () => {
  const [friendRequests, setFriendRequests] = useState([
    { id: 1, name: 'John Doe', avatar: '' },
    { id: 2, name: 'Jane Smith', avatar: '' }
  ]);

  const [recentChats, setRecentChats] = useState([
    { id: 1, name: 'Alice Johnson', avatar: '', lastMessage: 'Hey, how are you?' },
    { id: 2, name: 'Bob Williams', avatar: '', lastMessage: 'See you tomorrow!' },
    { id: 3, name: 'Charlie Brown', avatar: '', lastMessage: 'Thanks for the help!' }
  ]);

  const [friends, setFriends] = useState([
    { id: 1, name: 'Mike Davis', avatar: '', status: 'online' },
    { id: 2, name: 'Sarah Wilson', avatar: '', status: 'offline' }
  ]);

  const handleAcceptRequest = (id) => {
    const acceptedFriend = friendRequests.find(req => req.id === id);
    setFriendRequests(friendRequests.filter(req => req.id !== id));
    setFriends([...friends, { ...acceptedFriend, status: 'online' }]);
    console.log(`Accepted friend request from user ${id}`);
  };

  const handleRejectRequest = (id) => {
    setFriendRequests(friendRequests.filter(req => req.id !== id));
    console.log(`Rejected friend request from user ${id}`);
  };

  const handleOpenChat = (friendId) => {
    console.log(`Opening chat with friend ${friendId}`);
    // Navigate to chat page or open chat modal
  };

  const handleFriendOptions = (friendId) => {
    console.log(`Opening options for friend ${friendId}`);
    // Open options menu
  };

  const handleAddFriends = () => {
    console.log('Opening add friends modal');
    // Open add friends modal or navigate to add friends page
  };

  const handleCreateGroupChat = () => {
    console.log('Creating group chat');
    // Open group chat creation modal
  };

  return (
    <div className="friends-container">
      <div className="friends-card">
        {/* Header Section */}
        <div className="friends-header-section">
          <div className="header-content">
            <h1>Friends and Chat</h1>
            <p>Manage friend requests and chat with friends</p>
          </div>
          <button className="add-friends-btn" onClick={handleAddFriends}>
            Add Friends
          </button>
        </div>

        {/* Friend Requests Section */}
        <div className="friends-section">
          <div className="section-header">
            <h2>Friend Requests:</h2>
            <p>{friendRequests.length} Pending</p>
          </div>
          {friendRequests.length > 0 ? (
            friendRequests.map(request => (
              <div key={request.id} className="request-item">
                <div className="avatar" title={request.name}></div>
                <div className="request-actions">
                  <button 
                    className="action-btn accept-btn" 
                    onClick={() => handleAcceptRequest(request.id)}
                    aria-label="Accept friend request"
                  >
                    ✓
                  </button>
                  <button 
                    className="action-btn reject-btn" 
                    onClick={() => handleRejectRequest(request.id)}
                    aria-label="Reject friend request"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p style={{ color: '#9999cc', fontSize: '14px', padding: '12px 0' }}>
              No pending friend requests
            </p>
          )}
        </div>

        {/* Recent Chats Section */}
        <div className="friends-section">
          <div className="section-header">
            <h2>Recent chats:</h2>
            <p>{recentChats.length} conversations</p>
          </div>
          {recentChats.map(chat => (
            <div 
              key={chat.id} 
              className="chat-item"
              onClick={() => handleOpenChat(chat.id)}
            >
              <div className="avatar" title={chat.name}></div>
              <div className="chat-icon">💬</div>
            </div>
          ))}
        </div>

        {/* Friends List Section */}
        <div className="friends-section">
          <div className="friends-list-header">
            <h2>Friends:</h2>
            <button className="create-group-btn" onClick={handleCreateGroupChat}>
              Create group chat
            </button>
          </div>
          {friends.map(friend => (
            <div key={friend.id} className="friend-item">
              <div className="avatar" title={friend.name}></div>
              <div className="friend-actions">
                <button 
                  className="icon-btn" 
                  onClick={() => handleFriendOptions(friend.id)}
                  aria-label="Friend options"
                >
                  ☰
                </button>
                <button 
                  className="icon-btn" 
                  onClick={() => handleOpenChat(friend.id)}
                  aria-label="Open chat"
                >
                  💬
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Friends;