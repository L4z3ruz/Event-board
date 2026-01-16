import { useLocation } from "react-router-dom";
import Header from "./header";

function Layout({ children }) {
  const location = useLocation();
  const hideHeader = location.pathname === "/"; // hide on landing page

  return (
    <div className="app">
      {!hideHeader && <Header />}
      <div className="content">
        {children}
      </div>
    </div>
  );
}

export default Layout;
