import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [moviesList, setMoviesList] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load popular movies on first render
  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMoviesList(popularMovies.filter((movie) => movie.poster_path));
      } catch (err) {
        console.error(err);
        setError("Poyiiii UMBIKOOOO.....");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);

  // Search handler
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      setLoading(true);
      const searchResults = await searchMovies(searchQuery);
      // Filter out movies without posters
      setMoviesList(searchResults.filter((movie) => movie.poster_path));
    } catch (err) {
      console.error(err);
      setError("POYIII UMBIKOOO.....");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      {/* 🔍 Search Bar */}
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="movies-grid">
        {moviesList.length > 0 ? (
          moviesList.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))
        ) : (
          !loading && <p>No movies found!</p>
        )}
      </div>
    </div>
  );
}

export default Home;
