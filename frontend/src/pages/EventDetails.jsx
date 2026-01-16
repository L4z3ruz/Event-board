import { useParams, useNavigate } from "react-router-dom";
import { events } from "../assets/EventData";
import { useEffect, useRef, useState } from "react";
import { useBookmarks } from "../context/BookmarkContext";

function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((e) => e.id === parseInt(id));

  const imgRef = useRef(null);
  const [isVertical, setIsVertical] = useState(false);

  const { bookmarkedIds } = useBookmarks();
  const isBookmarked = bookmarkedIds.includes(event?.id);

  useEffect(() => {
    if (!imgRef.current) return;

    const img = imgRef.current;

    const handleLoad = () => {
      if (img.naturalHeight > img.naturalWidth) {
        setIsVertical(true);
      } else {
        setIsVertical(false);
      }
    };

    img.addEventListener("load", handleLoad);
    return () => img.removeEventListener("load", handleLoad);
  }, [event?.image]);

  if (!event) return <p>Event not found</p>;

  return (
    <div className={`event-detail ${isVertical ? "vertical" : ""}`}>
      <button onClick={() => navigate(-1)} className="back-btn">← Back</button>

      {/* Bookmark indicator (non-interactive) */}
      {isBookmarked && (
        <div className="bookmark-detail-indicator">🔖</div>
      )}

      <div className="event-media">
        {event.image && (
          <img ref={imgRef} src={event.image} alt={event.title} />
        )}
      </div>

      <div className="event-info">
        <h2>{event.title}</h2>
        <p><strong>Date:</strong> {event.date}</p>
        <p><strong>Location:</strong> {event.location}</p>
        <p>{event.description}</p>
      </div>
    </div>
  );
}

export default EventDetail;
