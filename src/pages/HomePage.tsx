
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { getMovies } from "../services/movieService";
import { useMovieStore } from "../store/movieStore";

export default function HomePage() {
  const movies = useMovieStore((state) => state.movies);
  const setMovies = useMovieStore((state) => state.setMovies);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const data = await getMovies();
        setMovies(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [setMovies]);

  return (
    <>
      <Navbar />

      <main className="page-container">
        <section className="hero">
          <p className="eyebrow">YOUR PERSONAL MOVIE COLLECTION</p>
          <h1>Discover your next <span>favourite film.</span></h1>
          <p>
            Keep track of the movies you love, the ones you're watching,
            and the ones waiting on your list.
          </p>
        </section>

        <section className="movie-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR COLLECTION</p>
              <h2>Explore Movies</h2>
            </div>

            <span className="movie-count">
              {movies.length} Movies
            </span>
          </div>

          {loading && <p>Loading movies...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && !error && movies.length === 0 && (
            <p>No movies found.</p>
          )}

          {!loading && !error && (
            <div className="movie-grid">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
