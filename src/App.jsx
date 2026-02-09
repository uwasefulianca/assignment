import React, { useState } from "react";
import "./App.css";
import Login from "./components/login";
import Home from "./components/Home";
import About from "./components/About";
import Team from "./components/Team";
import Contact from "./components/Contact";
import { Facebook, Instagram } from "lucide-react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");

  const toggleNav = () => {
    setIsNavVisible(!isNavVisible);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsNavVisible(false);
    setCurrentPage("home");
  };

  const navigateTo = (page) => {
    setCurrentPage(page);
    setIsNavVisible(false);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home />;
      case "about":
        return <About />;
      case "team":
        return <Team />;
      case "contact":
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="app">
      
      {/* Header */}
      <header className="header">
        <div className="header-top">
          <button className="menu-icon" onClick={toggleNav}>
            {isNavVisible ? "✖" : "☰"}
          </button>
          <h1>Welcome to Garden</h1>
        </div>
      </header>

      {/* Navbar */}
      {isNavVisible && (
        <nav className="navbar">
          <button onClick={() => navigateTo("home")}>Home</button>
          <button onClick={() => navigateTo("about")}>About</button>
          <button onClick={() => navigateTo("team")}>Team</button>
          <button onClick={() => navigateTo("contact")}>Contact</button>
          <button onClick={handleLogout}>Log Out</button>
        </nav>
      )}

      {/* Main Content */}
      <main className={`content ${isNavVisible ? "shifted" : ""}`}>
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Social Media</h3>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook">
                <Facebook size={24} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram">
                <Instagram size={24} />
              </a>
            </div>
          </div>
          <div className="footer-section">
            <h3>Contact Us</h3>
            <p>Email: uwasemagnific@gmail.com</p>
            <p>Phone: +250 079 506 668</p>
            <p>copy right by ❤️ magnifique</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
