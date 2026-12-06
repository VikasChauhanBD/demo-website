import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="navbar-container">
      <div className="navbar-inner">
        {/* Logo */}
        <Link className="navbar-brand" to="/" aria-label="Dr. Apurv Mehra home">
          <span>Dr. Apurv Mehra</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "Close menu" : "Menu"}
        </button>

        {/* Navigation Links */}
        <nav
          id="primary-navigation"
          className="navbar-links"
          aria-label="Main navigation"
          data-open={menuOpen}
        >
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/about">About</NavLink>

          <NavLink to="/clinic">Clinic</NavLink>

          <NavLink to="/initiatives">Initiatives</NavLink>

          <NavLink to="/mentors">Mentors</NavLink>

          <NavLink to="/students">Students</NavLink>

          <NavLink to="/gallery">Gallery</NavLink>
        </nav>
      </div>
    </header>
  );
}
