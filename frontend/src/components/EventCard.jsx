import { useState } from "react";
import { Link } from "react-router-dom";
import { useBookmarks } from "../context/BookmarkContext";

function EventCard({ event }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { bookmarkedIds, toggleBookmark } = useBookmarks();
  const isBookmarked = bookmarkedIds.includes(event.id);

  return (
    <Link to={`/events/${event.id}`} className="event-card-link">
      <div className="event-card">
        {event.image && <img src={event.image} alt={event.title} />}
        <h3>{event.title}</h3>
        <p className="date">{event.date}</p>
        <p className="location">{event.location}</p>
        <p className="description">{event.description}</p>

        {/* More options + bookmark button */}
        <div className="more-menu-container">

          {/* Bookmark button on the left of submenu */}
          <button
            className={`bookmark-btn ${isBookmarked ? "bookmarked" : ""}`}
            onClick={(e) => {
              e.preventDefault(); // prevent link navigation
              toggleBookmark(event.id);
            }}
          >
            🔖
          </button>

          {/* Submenu button */}
          <button
            className="more-btn"
            onClick={(e) => {
              e.preventDefault(); // prevent link navigation
              setMenuOpen((prev) => !prev);
            }}
          >
            ⋯
          </button>

          {/* Dropdown menu */}
          {menuOpen && (
            <ul className="more-menu">
              <li>Share</li>
              <li>Report</li>
            </ul>
          )}
        </div>
      </div>
    </Link>
  );
}

export default EventCard;
