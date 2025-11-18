<<<<<<< Updated upstream
=======
const OMDB_API_KEY = '6bdacf8a';
const OMDB_BASE_URL = 'http://www.omdbapi.com';

export const getImageUrl = (path) => {
  if (!path || path === 'N/A') return 'https://via.placeholder.com/342x513?text=No+Image';
  return path;
};

const fetchFromOMDB = async (params = {}) => {
  const url = new URL(OMDB_BASE_URL);
  url.searchParams.append('apikey', OMDB_API_KEY);
  
  Object.keys(params).forEach(key => {
    url.searchParams.append(key, params[key]);
  });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`OMDB API Error: ${response.statusText}`);
  }
  
  return response.json();
};

export const omdbAPI = {
  // Search movies
  searchMovies: async (query, page = 1) => {
    try {
      const data = await fetchFromOMDB({ s: query, page, type: 'movie' });
      console.log('OMDB API Response:', data);
      
      if (data.Response === 'False') {
        console.log('OMDB Error:', data.Error);
        return { results: [], page: 1, total_pages: 0, total_results: 0 };
      }
      
      if (!data.Search || data.Search.length === 0) {
        return { results: [], page: 1, total_pages: 0, total_results: 0 };
      }
      
      return {
        results: data.Search.map(movie => ({
          id: movie.imdbID,
          title: movie.Title,
          poster_path: movie.Poster,
          release_date: movie.Year,
          vote_average: 0
        })),
        page: parseInt(page),
        total_pages: Math.ceil(parseInt(data.totalResults || 0) / 10),
        total_results: parseInt(data.totalResults || 0)
      };
    } catch (error) {
      console.error('OMDB Search Error:', error);
      return { results: [], page: 1, total_pages: 0, total_results: 0 };
    }
  },

  // Get movie details by IMDB ID
  getMovieDetails: async (imdbId) => {
    const data = await fetchFromOMDB({ i: imdbId, plot: 'full' });
    if (data.Response === 'False') {
      throw new Error('Movie not found');
    }
    return {
      id: data.imdbID,
      title: data.Title,
      poster_path: data.Poster,
      backdrop_path: data.Poster,
      release_date: data.Released,
      overview: data.Plot,
      vote_average: parseFloat(data.imdbRating) || 0,
      runtime: parseInt(data.Runtime) || 0,
      genres: data.Genre ? data.Genre.split(', ').map(name => ({ name })) : [],
      production_companies: [],
      tagline: data.Awards || ''
    };
  },

  // Get trending/popular movies (using search with popular terms)
  getTrending: async () => {
    const queries = ['action', 'marvel', 'adventure'];
    const randomQuery = queries[Math.floor(Math.random() * queries.length)];
    return omdbAPI.searchMovies(randomQuery, 1);
  },

  getPopular: async (page = 1) => {
    return omdbAPI.searchMovies('action', page);
  },

  getTopRated: async (page = 1) => {
    return omdbAPI.searchMovies('classic', page);
  },

  getNowPlaying: async (page = 1) => {
    return omdbAPI.searchMovies('2024', page);
  },

  getUpcoming: async (page = 1) => {
    return omdbAPI.searchMovies('2025', page);
  },

  // Not supported by OMDB, return empty
  getRecommendations: async () => {
    return { results: [], page: 1, total_pages: 0 };
  },

  getGenres: async () => {
    return { genres: [] };
  },

  discoverByGenre: async () => {
    return { results: [], page: 1, total_pages: 0 };
  }
};

export const tmdbAPI = omdbAPI;
export default omdbAPI;
>>>>>>> Stashed changes
