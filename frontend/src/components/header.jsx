import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

function Header({ disableInteractive = false }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    // Optional: add callback to filter events
  };

  const handleMenuClick = () => {
    if (!disableInteractive) setOpen(!open);
  };

  return (
    <header className="header">
      {/* Left section: menu and title */}
      <div className="header-left">
        <button
          className="menu-btn"
          onClick={handleMenuClick}
          disabled={disableInteractive}
          style={{
            cursor: disableInteractive ? "default" : "pointer",
            opacity: disableInteractive ? 0.5 : 1,
          }}
        >
          ☰
        </button>
        <h2>Event Board</h2>
      </div>

      {/* Center: search bar */}
      <div className="header-center">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={handleSearch}
          className="search-input"
          disabled={disableInteractive}
          style={{
            cursor: disableInteractive ? "default" : "text",
            opacity: disableInteractive ? 0.5 : 1,
          }}
        />
      </div>

      {/* Right section: dark mode toggle */}
      {!disableInteractive && (
      <div className="header-right">
        <label className="switch">
          <input type="checkbox" checked={darkMode} onChange={toggleTheme} />
          <span className="slider"></span>
        </label>
      </div>)}

      {/* Sidebar menu */}
      {!disableInteractive && (
        <div className={`sidebar-dropdown ${open ? "open" : ""}`}>
          <button className="close-btn" onClick={() => setOpen(false)}>✕</button>
          <Link to="/events" onClick={() => setOpen(false)}>Events</Link>
          <Link to="/create" onClick={() => setOpen(false)}>Create Event</Link>
          <Link to="/bookmarks" onClick={() => setOpen(false)}>Bookmarked Events</Link>
        </div>
      )}

      {!disableInteractive && open && (
        <div className="overlay" onClick={() => setOpen(false)}></div>
      )}
    </header>
  );
}

export default Header;
