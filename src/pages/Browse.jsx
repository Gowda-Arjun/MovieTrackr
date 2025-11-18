import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import "./Browse.css";

export default function Browse() {
  return (
    <>
      <div className="browse-container">

        {/* Search bar */}
        <div className="search-section">
          <input
            className="search-input"
            placeholder="Search for movies, series, discussions"
          />
        </div>

        {/* Tabs */}
        <div className="tabs">
          <button className="tab active">My Movies</button>
          <button className="tab">Discussions</button>
          <button className="tab">Reminders</button>
          <button className="tab">Suggestions</button>
        </div>

        {/* Filters */}
        <div className="filter-section">
          <h3>Filters & Sorting</h3>

          <div className="filter-row">
            <select><option>Popularity</option></select>
            <select><option>All Languages</option></select>
            <select><option>All Status</option></select>
          </div>

          <div className="status-boxes">
            <div className="status-card">Currently Watching<br/><span>4 movies</span></div>
            <div className="status-card">Completed<br/><span>3 movies</span></div>
            <div className="status-card">Plan to Watch<br/><span>3 movies</span></div>
          </div>
        </div>

        {/* Section: Currently Watching */}
        <div className="section">
          <div className="section-header">
            <h2>Currently Watching <span>4</span></h2>
          </div>

          <div className="card-row">
            <MovieCard />
            <MovieCard />
            <MovieCard />
            <MovieCard />
          </div>
        </div>

        {/* Section: Completed */}
        <div className="section">
          <div className="section-header">
            <h2>Completed <span>3</span></h2>
          </div>

          <div className="card-row">
            <MovieCard />
            <MovieCard />
            <MovieCard />
          </div>
        </div>

        {/* Section: Plan to Watch */}
        <div className="section">
          <div className="section-header">
            <h2>Plan to Watch <span>3</span></h2>
          </div>

          <div className="card-row">
            <MovieCard />
            <MovieCard />
            <MovieCard />
          </div>
        </div>

      </div>
    </>
  );
}
