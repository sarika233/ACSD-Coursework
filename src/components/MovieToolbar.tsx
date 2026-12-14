
import type { WatchStatus } from "../types/movie";

export type StatusFilter = "All" | WatchStatus;

interface MovieToolbarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
}

export default function MovieToolbar({
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusChange,
}: MovieToolbarProps) {
  return (
    <div className="movie-toolbar">
      <div className="search-field">
        <label htmlFor="movie-search">Search movies</label>
        <input
          id="movie-search"
          type="search"
          placeholder="Search by title, genre or description..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="filter-field">
        <label htmlFor="status-filter">Watch status</label>
        <select
          id="status-filter"
          value={statusFilter}
          onChange={(event) =>
            onStatusChange(event.target.value as StatusFilter)
          }
        >
          <option value="All">All movies</option>
          <option value="Want to Watch">Want to Watch</option>
          <option value="Watching">Watching</option>
          <option value="Watched">Watched</option>
        </select>
      </div>
    </div>
  );
}
