import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav-wrapper">

      <Link to="/browse" className="nav-left">
        <div className="logo-box">🎬</div>
        <div className="logo-text">
          <h1>MovieTrackr</h1>
          <p>Track, Discuss & Discover</p>
        </div>
      </Link>

      <div className="nav-right">
        <button className="icon-btn">
          🔔 <span className="badge">3</span>
        </button>

        <Link to="/friends" className="icon-btn">👥 Friends</Link>
        <Link to="/profile" className="icon-btn">👤 Profile</Link>

        <Link to="/login" className="login-btn">Login</Link>
        <button className="add-btn">✏️ Add Movie</button>
      </div>
    </nav>
  );
}
