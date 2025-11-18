import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "15px", display: "flex", gap: "20px" }}>
      <Link to="/">Home</Link>
      <Link to="/browse">Browse</Link>
      <Link to="/my-list">My List</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/login">Login</Link>
    </nav>
  );
}
