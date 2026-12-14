
import type { WatchStatus } from "../types/movie";

interface MovieStatusBadgeProps {
  status: WatchStatus;
}

export default function MovieStatusBadge({
  status,
}: MovieStatusBadgeProps) {
  const statusClass = status.toLowerCase().replaceAll(" ", "-");

  return (
    <span className={`status status-${statusClass}`}>
      {status}
    </span>
  );
}
