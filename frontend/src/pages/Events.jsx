import { events } from "../assets/EventData";
import EventCard from "../components/EventCard";
import Masonry from "react-masonry-css";
import "../styles/eventcard.css";
import "../styles/events.css";

function Events() {
      const breakpointColumnsObj = {
    default: 4,  // desktop
    1200: 3,
    900: 2,
    600: 1,       
  };
  return (
    <Masonry   breakpointCols={breakpointColumnsObj}
      className="events-masonry"
      columnClassName="events-masonry-column"
    >
    

      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
      </Masonry>
 

  );
}

export default Events;
