import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import "./Browse.css";
import { Link } from "react-router-dom";

export default function Browse() {
<<<<<<< Updated upstream
=======
  const { isAuthenticated } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("browse");

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const [trendingData, popularData, upcomingData] = await Promise.all([
        tmdbAPI.getTrending(),
        tmdbAPI.getPopular(),
        tmdbAPI.getUpcoming()
      ]);
      
      setTrending(trendingData.results.slice(0, 10));
      setPopular(popularData.results.slice(0, 10));
      setUpcoming(upcomingData.results.slice(0, 10));
      setMovies(popularData.results);
    } catch (error) {
      console.error("Error loading movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      loadMovies();
      return;
    }

    try {
      setSearchLoading(true);
      const data = await tmdbAPI.searchMovies(searchQuery);
      console.log('Search results:', data);
      setMovies(data.results);
      if (data.results.length === 0) {
        alert('No movies found. Try searching for specific movie titles like "Batman", "Titanic", etc.');
      }
    } catch (error) {
      console.error("Error searching movies:", error);
      alert('Search failed. Please try again with a specific movie title.');
    } finally {
      setSearchLoading(false);
    }
  };

  if (loading) {
    return <div style={{padding: '50px', textAlign: 'center'}}>Loading movies...</div>;
  }

>>>>>>> Stashed changes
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
          <Link to="/discussion" className="tab" style={{ textDecoration: "none" }}>
            Discussions
          </Link>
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

        {/* 🎬 Horizontal Scroll Sections */}
        <Section title="Currently Watching (4)">
          <MovieCard />
          <MovieCard />
          <MovieCard />
          <MovieCard />
        </Section>

        <Section title="Completed (3)">
          <MovieCard />
          <MovieCard />
          <MovieCard />
        </Section>

        <Section title="Plan to Watch (3)">
          <MovieCard />
          <MovieCard />
          <MovieCard />
        </Section>

      </div>
    </>
  );
}

/* 🟣 Reusable Section Component */
function Section({ title, children }) {
  return (
    <div className="section">
      <h2 className="section-title">{title}</h2>
      <div className="cards-container">
        {children}
      </div>
    </div>
  );
}
