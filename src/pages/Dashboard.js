import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>🚀 Dashboard</h1>
      <p>Welcome back! You are successfully authenticated.</p>
      
      <nav style={{ margin: '20px 0' }}>
        <Link to="/profile">Go to Profile</Link>
      </nav>

      <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
        <h3>Your Session Info:</h3>
        <code style={{ wordBreak: 'break-all' }}>
          Token: {user?.token.substring(0, 50)}...
        </code>
      </div>

      <button 
        onClick={handleLogout}
        style={{ marginTop: '20px', backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '10px 20px', cursor: 'pointer', borderRadius: '5px' }}
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;