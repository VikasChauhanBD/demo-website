import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

export default function navbar({ pages }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar-container">
      <div className="navbar-inner">
        <Link
          className="navbar-brand"
          to="/"
          aria-label="Dr. Apurv Mehra home"
          onClick={() => setMenuOpen(false)}
        >
          <span>Dr. Apurv Mehra</span>
        </Link>
        <button
          className="navbar-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close menu" : "Menu"}
        </button>
        <nav
          id="primary-navigation"
          className="navbar-links"
          aria-label="Main navigation"
          data-open={menuOpen}
        >
          {pages.map(({ path, label, navigationLabel }) => (
            <NavLink
              key={path}
              to={path}
              end
              onClick={() => setMenuOpen(false)}
            >
              {navigationLabel ?? label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
