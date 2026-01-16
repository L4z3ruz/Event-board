import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout";
import Landing from "./pages/Landing";
import Events from "./pages/Events";
import CreateEvent from "./pages/EventCreation";
import EventDetail from "./pages/EventDetails"; 
import BookmarkedEvents from "./pages/BookmarkedEvents";
import "./styles/layout.css";
import "./styles/events.css";

function App() {
  return (
    <Layout>
      <Routes>
        
        <Route path="/" element={<Landing />} />
        <Route path="/events" element={<Events />} />
        <Route path="/create" element={<CreateEvent />} />
        <Route path="/events/:id" element={<EventDetail />} /> {/* event details */}
        <Route path="/bookmarks" element={<BookmarkedEvents />} />
        

      </Routes>
      
    </Layout>
  );
}

export default App;
