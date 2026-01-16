
import { Link } from "react-router-dom";
import Events from "./Events"; 
import "../styles/landing.css";
function Landing() {
  return (
    <div className="landing-wrapper">
      {/* Events page underneath */}
      <Events />

      {/* Frosted glass overlay */}
      <div className="landing-overlay">

        <div className="landing-content">
          <h1>Welcome to Event Board</h1>
          <p>Discover, create, and bookmark events with ease.</p>

          <div className="landing-buttons">
            <Link to="/events" className="landing-btn">Browse Events</Link>
            <Link to="/create" className="landing-btn">Create Event</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;
