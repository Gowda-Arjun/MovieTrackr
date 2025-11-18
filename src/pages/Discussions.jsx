import "./Discussions.css";
import { Link } from "react-router-dom";

export default function Discussions() {
  return (
    <div className="discussion-page">
      <h2>Community Discussions</h2>
      <p>Join the conversation about your favorite movies</p>

      {/* 🔗 Start Discussion Link */}
      <div className="discussion-top-row">
        <div className="filter-buttons">
          <button>All</button>
          <button>Trending</button>
          <button>Spoilers</button>
          <button>Theories</button>
          <button>Reviews</button>
        </div>

        <Link to="/start-discussion" style={{ textDecoration: "none" }}>
          <button className="start-discussion">Start Discussion</button>
        </Link>
      </div>

      {/* Discussion List */}
      <div className="discussion-list">

        {/* Discussion Card 1 */}
        <div className="discussion-card">
          <div className="user-info">
            <img
              src="https://i.pravatar.cc/40?img=32"
              alt="avatar"
              className="avatar"
            />
            <div>
              <strong>Sarah Chen</strong>
              <p style={{ margin: 0, color: "#aaa", fontSize: "0.8rem" }}>
                2 hours ago
              </p>
            </div>
          </div>

          <span className="movie-tag">The Quantum Paradox</span>

          <p className="content">
            Just finished episode 5! The plot twist with the parallel universes
            completely blew my mind. What did everyone think about the ending?
          </p>

          <div className="hashtags">
            <span>#spoilers</span>
            <span>#episode5</span>
            <span>#discussion</span>
          </div>

          <div className="actions">
            <span>💬 Reply (8)</span>
            <span>❤️ 24</span>
          </div>
        </div>

        {/* Discussion Card 2 */}
        <div className="discussion-card">
          <div className="user-info">
            <img
              src="https://i.pravatar.cc/40?img=12"
              alt="avatar"
              className="avatar"
            />
            <div>
              <strong>Mike Rodriguez</strong>
              <p style={{ margin: 0, color: "#aaa", fontSize: "0.8rem" }}>
                5 hours ago
              </p>
            </div>
          </div>

          <span className="movie-tag">Shadow Warriors</span>

          <p className="content">
            The cinematography in this film is absolutely stunning! Every frame
            could be a painting. Highly recommend watching in 4K.
          </p>

          <div className="hashtags">
            <span>#cinematography</span>
            <span>#recommendation</span>
          </div>

          <div className="actions">
            <span>💬 Reply (12)</span>
            <span>❤️ 42</span>
          </div>
        </div>
      </div>
    </div>
  );
}
