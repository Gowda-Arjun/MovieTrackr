import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Reminders.css';

const Reminders = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Reminders');
  const [searchQuery, setSearchQuery] = useState('');

  // Sample upcoming releases data
  const upcomingReleases = [
    { id: 1, title: 'Dune: Part Three', releaseDate: '2026-12-18', type: 'Movie' },
    { id: 2, title: 'Avatar 4', releaseDate: '2026-12-18', type: 'Movie' },
    { id: 3, title: 'Stranger Things S5', releaseDate: '2025-06-15', type: 'Series' },
  ];

  const handleManageNotifications = () => {
    console.log('Opening notification settings');
    // Navigate to notification settings or open modal
  };

  const handleAddMovie = () => {
    console.log('Opening add movie modal');
    // Open add movie modal or navigate
  };

  return (
    <div className="reminders-page">
      {/* Navbar */}
      <nav className="reminders-navbar">
        <div className="navbar-left" onClick={() => navigate('/')}>
          <div className="logo-icon">🎬</div>
          <div className="logo-text">
            <h1>MovieTrackr</h1>
            <p>Track, Discuss & Discover</p>
          </div>
        </div>
        <div className="navbar-right">
          <button className="nav-icon-btn" onClick={() => navigate('/notifications')}>
            🔔
            <span className="notification-dot">3</span>
          </button>
          <button className="nav-icon-btn" onClick={() => navigate('/friends')}>
            👥 Friends
          </button>
          <button className="nav-icon-btn" onClick={() => navigate('/profile')}>
            👤 Profile
          </button>
          <button className="add-movie-btn" onClick={handleAddMovie}>
            ✏️ Add Movie
          </button>
        </div>
      </nav>

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input 
            type="text" 
            placeholder="Search for movies, series, discussions"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-section">
        <button 
          className={`tab ${activeTab === 'My Movies' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('My Movies');
            navigate('/browse');
          }}
        >
          My Movies
        </button>
        <button 
          className={`tab ${activeTab === 'Discussions' ? 'active' : ''}`}
          onClick={() => setActiveTab('Discussions')}
        >
          Discussions
        </button>
        <button 
          className={`tab ${activeTab === 'Reminders' ? 'active' : ''}`}
          onClick={() => setActiveTab('Reminders')}
        >
          Reminders
          <span className="tab-badge">3</span>
        </button>
        <button 
          className={`tab ${activeTab === 'Suggestions' ? 'active' : ''}`}
          onClick={() => setActiveTab('Suggestions')}
        >
          Suggestions
        </button>
      </div>

      {/* Main Content */}
      <div className="reminders-content">
        {/* Upcoming Releases Section */}
        <div className="upcoming-section">
          <div className="section-header">
            <h2>Upcoming Releases</h2>
            <p className="section-subtitle">Never miss a new episode or movie premiere</p>
          </div>

          {/* Empty Release Cards */}
          <div className="release-cards">
            <div className="release-card empty"></div>
            <div className="release-card empty"></div>
            <div className="release-card empty"></div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="notification-cta">
          <div className="cta-icon">🔔</div>
          <h3>Want to get notified?</h3>
          <p>Add movies to your watchlist to receive reminders</p>
          <button className="manage-notifications-btn" onClick={handleManageNotifications}>
            Manage notifications
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reminders;