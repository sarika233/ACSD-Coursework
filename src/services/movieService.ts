
import type { Movie } from "../types/movie";

export const getMovies = async (): Promise<Movie[]> => {
  const response = await fetch("/movies.json");

  if (!response.ok) {
    throw new Error("Failed to load movies. Please try again.");
  }

  const movies: Movie[] = await response.json();

  return movies;
};
