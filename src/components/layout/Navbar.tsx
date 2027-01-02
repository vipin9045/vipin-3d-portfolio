import { useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`navbar ${menuOpen ? "menu-open" : ""}`}>
      <Link to="/" className="logo">
        VK<span>.</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(true)}
        aria-label="Open navigation"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        ☰
      </button>

      <nav
        id="main-navigation"
        className={`nav-links ${menuOpen ? "active" : ""}`}
      >
        <a href="#about" onClick={() => setMenuOpen(false)}>
          About
        </a>

        <span className="doom-divider" />

        <Link to="/professional-skills" onClick={() => setMenuOpen(false)}>
          Skills
        </Link>
        <span className="doom-divider" />

        <Link to="/projects" onClick={() => setMenuOpen(false)}>
          Projects
        </Link>

        <span className="doom-divider" />

        <a href="/resumes/index.html" onClick={() => setMenuOpen(false)}>
          Resume
        </a>

        <span className="doom-divider" />

        <a href="#contact" onClick={() => setMenuOpen(false)}>
          Contact ↗
        </a>

        <button
          className="doom-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
        >
          ✕
        </button>

        <div className="doom-energy" />
      </nav>
    </header>
  );
}

export default Navbar;
