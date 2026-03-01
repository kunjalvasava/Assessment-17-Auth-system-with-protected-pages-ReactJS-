import React from 'react';
import { Link } from 'react-router-dom';
import './Profile.css'; // Import the new styles

const Profile = () => {
  // In a real app, you'd get this from useAuth() or an API call
  const adminData = {
    username: "System_Admin",
    email: "admin@test.com",
    role: "Administrator",
    status: "Active",
    joined: "March 2026"
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <h1>👤 User Profile</h1>
          <p>Private Administrative Access</p>
        </div>

        <div className="profile-body">
          <div className="info-group">
            <span className="label">Username:</span>
            <span className="value">{adminData.username}</span>
          </div>
          
          <div className="info-group">
            <span className="label">Email:</span>
            <span className="value">{adminData.email}</span>
          </div>

          <div className="info-group">
            <span className="label">Role:</span>
            <span className="value"><strong>{adminData.role}</strong></span>
          </div>

          <div className="info-group">
            <span className="label">Account Status:</span>
            <span className="value">
              <span className="status-badge">{adminData.status}</span>
            </span>
          </div>

          <div className="info-group">
            <span className="label">Member Since:</span>
            <span className="value">{adminData.joined}</span>
          </div>
        </div>

        <Link to="/dashboard" className="back-link">
          ← Back to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Profile;