
import type { Movie, WatchStatus } from "../types/movie";

const isWatchStatus = (value: unknown): value is WatchStatus => {
  return (
    value === "Want to Watch" ||
    value === "Watching" ||
    value === "Watched"
  );
};

const isMovie = (value: unknown): value is Movie => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const movie = value as Record<string, unknown>;

  return (
    typeof movie.id === "number" &&
    Number.isFinite(movie.id) &&
    typeof movie.title === "string" &&
    typeof movie.year === "number" &&
    typeof movie.genre === "string" &&
    typeof movie.rating === "number" &&
    typeof movie.duration === "number" &&
    typeof movie.overview === "string" &&
    isWatchStatus(movie.status)
  );
};

export const getMovies = async (): Promise<Movie[]> => {
  const response = await fetch("/movies.json");

  if (!response.ok) {
    throw new Error("Failed to load movies. Please try again.");
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data) || !data.every(isMovie)) {
    throw new Error("The movie data has an invalid format.");
  }

  return data;
};
