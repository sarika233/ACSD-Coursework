
import type { Movie } from "../types/movie";
import MovieStatusBadge from "./MovieStatusBadge";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="movie-card">
      <div className="movie-poster">
        <span className="poster-symbol" aria-hidden="true">
          &#9654;
        </span>

        <span className="movie-rating">
          <span aria-hidden="true">&#9733;</span> {movie.rating}
        </span>
      </div>

      <div className="movie-info">
        <h2>{movie.title}</h2>

        <p className="movie-meta">
          {movie.year} &middot; {movie.genre} &middot; {movie.duration} min
        </p>

        <p className="movie-overview">{movie.overview}</p>

        <MovieStatusBadge status={movie.status} />
      </div>
    </article>
  );
}
