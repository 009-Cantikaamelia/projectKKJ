import React, { useState } from 'react';

const UserCard = ({ user, index }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isFollowed, setIsFollowed] = useState(false);

  const listGradients = [
    'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)', 
    'linear-gradient(135deg, #ff007f 0%, #ff758c 100%)', 
    'linear-gradient(135deg, #b125ea 0%, #4c11af 100%)', 
    'linear-gradient(135deg, #f857a6 0%, #ff5858 100%)'  
  ];

  const pakaiGradient = listGradients[index % listGradients.length];

  return (
    <div style={{
      background: pakaiGradient,
      borderRadius: '20px',
      padding: '25px',
      margin: '15px auto',
      width: '85%',
      maxWidth: '550px',
      color: '#ffffff',
      boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
      boxSizing: 'border-box'
    }}>
      {}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '15px' }}>
        <div style={{
          width: '55px',
          height: '55px',
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          color: '#333333',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '20px',
          fontWeight: 'bold',
          boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
        }}>
          {user.name ? user.name.charAt(0) : 'U'}
        </div>
        <div style={{ textAlign: 'left' }}>
          <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '700', color: '#ffffff' }}>{user.username}</h3>
          <p style={{ margin: '3px 0 0 0', opacity: 0.9, fontSize: '14px', color: '#ffffff' }}>{user.name}</p>
        </div>
      </div>

      {}
      <div style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.2)', 
        backdropFilter: 'blur(5px)',
        padding: '12px 15px', 
        borderRadius: '12px',
        fontSize: '14px',
        textAlign: 'left',
        marginBottom: '20px',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        📩 <strong>Email:</strong> {user.email}
      </div>

      {}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button 
          onClick={() => setIsLiked(!isLiked)}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '26px',
            cursor: 'pointer',
            padding: 0
          }}
        >
          {isLiked ? '❤️' : '🤍'}
        </button>

        <button
          onClick={() => setIsFollowed(!isFollowed)}
          style={{
            padding: '10px 30px',
            borderRadius: '25px',
            border: 'none',
            backgroundColor: isFollowed ? 'rgba(255,255,255,0.3)' : '#ffffff',
            color: isFollowed ? '#ffffff' : '#111111',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '14px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
          }}
        >
          {isFollowed ? 'Mengikuti' : 'Ikuti'}
        </button>
      </div>
    </div>
  );
};

export default UserCard;