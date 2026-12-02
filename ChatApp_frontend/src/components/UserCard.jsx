import React from 'react';

const getAvatarUrl = (name) => {
  return `https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=${encodeURIComponent(name)}`;
};

const UserCard = React.memo(({ user, pendingRequest, onSendRequest }) => {
  const isPending = pendingRequest === user.socketId;

  return (
    <div className={`user-card ${user.status === 'busy' ? 'busy' : ''}`}>
      <img
        src={getAvatarUrl(user.userName)}
        alt={user.userName}
        className="user-card-avatar"
        loading="lazy"
      />
      <div className="user-card-info">
        <div className="user-card-name">{user.userName}</div>
        <div className={`user-card-status ${user.status}`}>
          <span className="status-pill-dot" />
          {user.status === 'busy' ? 'In chat' : 'Available'}
        </div>
      </div>
      <button
        className={`request-btn ${isPending ? 'pending' : ''}`}
        onClick={() => onSendRequest(user.socketId)}
        disabled={user.status === 'busy' || !!pendingRequest}
        title={isPending ? 'Request pending' : `Chat with ${user.userName}`}
      >
        {isPending ? '⏳' : 'Chat'}
      </button>
    </div>
  );
});

UserCard.displayName = 'UserCard';

export default UserCard;
