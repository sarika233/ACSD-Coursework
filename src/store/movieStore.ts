
import { create } from "zustand";
import type { Movie } from "../types/movie";

interface MovieState {
  movies: Movie[];

  setMovies: (movies: Movie[]) => void;
  addMovie: (movie: Movie) => void;
  updateMovie: (updatedMovie: Movie) => void;
  deleteMovie: (id: number) => void;
}

export const useMovieStore = create<MovieState>((set) => ({
  movies: [],

  setMovies: (movies) => set({ movies }),

  addMovie: (movie) =>
    set((state) => ({
      movies: [...state.movies, movie],
    })),

  updateMovie: (updatedMovie) =>
    set((state) => ({
      movies: state.movies.map((movie) =>
        movie.id === updatedMovie.id ? updatedMovie : movie
      ),
    })),

  deleteMovie: (id) =>
    set((state) => ({
      movies: state.movies.filter((movie) => movie.id !== id),
    })),
}));
