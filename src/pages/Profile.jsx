import React from 'react';
import './Profile.css';

const Profile = () => {
  const handleEditProfile = () => {
    console.log('Edit profile clicked');
    // Add your edit logic here
  };

  const handleLogout = () => {
    console.log('Logout clicked');
    // Add your logout logic here
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <h1>Your Profile</h1>
          <p>View and manage your movie tracking profile</p>
        </div>

        <div className="profile-content">
          <div className="profile-info">
            <div className="profile-avatar">
              <div className="avatar-circle">A</div>
              <div className="status-indicator">Status:</div>
            </div>
            <div className="profile-details">
              <h2>Ash Ketchum</h2>
              <div className="username">@ashketchum</div>
              <div className="email">ashketchum@example.com</div>
              <div className="phone">Phone number:</div>
            </div>
          </div>

          <button className="edit-profile-btn" onClick={handleEditProfile}>
            Edit Profile
          </button>

          <div className="profile-section">
            <h3>Language Preference:</h3>
            <h3>Preferred Genre:</h3>
          </div>

          <div className="profile-section large">
            <h3>MovieScore:</h3>
          </div>

          <div className="profile-section large">
            <h3>Reviews Given:</h3>
          </div>

          <div className="profile-section large">
            <h3>Watch parties attended:</h3>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;