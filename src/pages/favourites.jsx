import "../css/Favorites.css"
import { useMovieContext } from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"

function Favourites() {
    const {favorites} = useMovieContext()

  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

    return (
        <div className="favorites-empty">
            <h2>Favourites Page</h2>
            <p>This is where your 💖 movies will be displayed.</p>
        </div>
    )
}

export default Favourites