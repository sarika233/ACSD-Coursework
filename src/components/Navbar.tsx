
export default function Navbar() {
  return (
    <header className="navbar">
      <a href="/" className="logo">
        <span className="logo-icon" aria-hidden="true">
          &#9654;
        </span>
        CineTrack
      </a>

      <nav aria-label="Main navigation">
        <a href="/" className="nav-link active" aria-current="page">
          Discover
        </a>
        <a href="#watchlist" className="nav-link">
          My Watchlist
        </a>
      </nav>

      <span className="profile-label">My Cinema</span>
    </header>
  );
}
