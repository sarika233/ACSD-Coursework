
import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="movie-card">
      <div className="movie-poster">
        <span className="poster-symbol">▶</span>
        <span className="movie-rating">★ {movie.rating}</span>
      </div>

      <div className="movie-info">
        <h2>{movie.title}</h2>

        <p className="movie-meta">
          {movie.year} · {movie.genre} · {movie.duration} min
        </p>

        <p className="movie-overview">{movie.overview}</p>

        <span className={`status status-${movie.status
          .toLowerCase()
          .replaceAll(" ", "-")}`}>
          {movie.status}
        </span>
      </div>
    </article>
  );
}
