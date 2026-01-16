import { events } from "../assets/EventData";
import EventCard from "../components/EventCard";
import { useBookmarks } from "../context/BookmarkContext";

function BookmarkedEvents() {
  const { bookmarkedIds } = useBookmarks();
  const bookmarkedEvents = events.filter((e) => bookmarkedIds.includes(e.id));

  if (!bookmarkedEvents.length) return <p>No bookmarked events yet.</p>;

  return (
    <div className="events-grid">
      {bookmarkedEvents.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}

export default BookmarkedEvents;
