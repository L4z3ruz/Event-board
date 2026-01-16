import { createContext, useState, useContext } from "react";

const BookmarkContext = createContext();

export const useBookmarks = () => useContext(BookmarkContext);

export function BookmarkProvider({ children }) {
  const [bookmarkedIds, setBookmarkedIds] = useState([]);

  const toggleBookmark = (eventId) => {
    setBookmarkedIds((prev) =>
      prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId]
    );
  };

  return (
    <BookmarkContext.Provider value={{ bookmarkedIds, toggleBookmark }}>
      {children}
    </BookmarkContext.Provider>
  );
}
