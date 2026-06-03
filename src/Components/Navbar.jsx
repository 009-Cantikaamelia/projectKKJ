import React from 'react';

const Navbar = ({ search, setSearch, totalLikes }) => {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 30px',
      borderBottom: '1px solid #1a0f3c',
      backgroundColor: '#0d0221'
    }}>
      {}
      <h1 className="stargram-logo">STARGRAM</h1>

      {}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <input
          type="text"
          placeholder=" Cari username..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: '8px 15px',
            borderRadius: '20px',
            border: '1px solid #3a2b6e',
            backgroundColor: '#160933',
            color: '#fff',
            outline: 'none',
            width: '200px'
          }}
        />
        <div style={{
          backgroundColor: '#160933',
          padding: '8px 15px',
          borderRadius: '20px',
          border: '1px solid #3a2b6e',
          color: '#ff2a74',
          fontWeight: 'bold'
        }}>
          ❤️ {totalLikes} Likes
        </div>
      </div>
    </nav>
  );
};

export default Navbar;