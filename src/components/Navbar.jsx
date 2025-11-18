import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav-wrapper">
      <div className="nav-left">
        <div className="logo-box">🎬</div>

        <div className="logo-text">
          <h1>MovieTrackr</h1>
          <p>Track, Discuss & Discover</p>
        </div>
      </div>

      <div className="nav-right">

        <button className="icon-btn">
          🔔 <span className="badge">3</span>
        </button>

        <button className="icon-btn">👥 Friends</button>

        <button className="icon-btn">👤 Profile</button>

        {/* ⭐ NEW LOGIN BUTTON */}
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <button className="add-btn">✏️ Add Movie</button>
      </div>
    </nav>
  );
}
