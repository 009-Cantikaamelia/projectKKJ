import React, { useState, useEffect } from 'react';
import Navbar from './Components/Navbar';
import UserCard from './Components/UserCard';
import Footer from './Components/Footer';

function App() {
  const [users, setUsers] = useState([]);
  
  const [search, setSearch] = useState('');
  
  const [totalLikes, setTotalLikes] = useState(0);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error('Gagal mengambil data:', error));
  }, []);

  const handleLikeToggle = (isLikedNow) => {
    if (isLikedNow) {
      setTotalLikes((prev) => prev + 1);
    } else {
      setTotalLikes((prev) => prev - 1);
    }
  };

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {}
      <Navbar search={search} setSearch={setSearch} totalLikes={totalLikes} />
      
      {}
      <main style={{ flex: 1, padding: '20px' }}>
        <div style={{
          maxWidth: '600px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          
          {}
          {}
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user, index) => (
              <UserCard 
                key={user.id} 
                user={user} 
                index={index} 
                onLikeToggle={handleLikeToggle} 
              />
            ))
          ) : (
            <div style={{ textAlign: 'center', marginTop: '50px', color: '#8e8e8e' }}>
              <p style={{ fontSize: '18px' }}>User "@{search}" tidak ditemukan</p>
            </div>
          )}
          
        </div>
      </main>
      
      {}
      <Footer />
      
    </div>
  );
}

export default App;