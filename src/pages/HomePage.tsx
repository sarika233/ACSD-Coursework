
import { useCallback, useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import MovieToolbar, {
  type StatusFilter,
} from "../components/MovieToolbar";
import { getMovies } from "../services/movieService";
import { useMovieStore } from "../store/movieStore";

export default function HomePage() {
  const movies = useMovieStore((state) => state.movies);
  const setMovies = useMovieStore((state) => state.setMovies);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");

  const loadMovies = useCallback(async () => {
    setLoading(true);
    setError(null);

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
  }, [setMovies]);

  useEffect(() => {
    void loadMovies();
  }, [loadMovies]);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        movie.title.toLowerCase().includes(search) ||
        movie.genre.toLowerCase().includes(search) ||
        movie.overview.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" || movie.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [movies, searchTerm, statusFilter]);

  return (
    <>
      <Navbar />

      <main className="page-container">
        <section className="hero">
          <p className="eyebrow">YOUR PERSONAL MOVIE COLLECTION</p>

          <h1>
            Discover your next <span>favourite film.</span>
          </h1>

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
              {filteredMovies.length} of {movies.length} Movies
            </span>
          </div>

          <MovieToolbar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
          />

          {loading && <p role="status">Loading movies...</p>}

          {error && (
            <div className="error-message" role="alert">
              <p>{error}</p>
              <button type="button" onClick={() => void loadMovies()}>
                Try again
              </button>
            </div>
          )}

          {!loading && !error && movies.length === 0 && (
            <p>No movies found in your collection.</p>
          )}

          {!loading && !error && movies.length > 0 &&
            filteredMovies.length === 0 && (
              <p>No movies match your search or selected filter.</p>
            )}

          {!loading && !error && filteredMovies.length > 0 && (
            <div className="movie-grid">
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
