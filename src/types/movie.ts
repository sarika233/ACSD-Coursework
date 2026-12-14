
export type WatchStatus = "Want to Watch" | "Watching" | "Watched";

export interface Movie {
  id: number;
  title: string;
  year: number;
  genre: string;
  rating: number;
  duration: number;
  overview: string;
  status: WatchStatus;
}
