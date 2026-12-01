import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import brandLogo from "../../../assets/images/tab-logo.png";

export default function Navbar2({ pages }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar2-container">
      <div className="navbar2-inner">
        <Link className="navbar2-brand" to="/" onClick={() => setMenuOpen(false)}>
          <img
            src={brandLogo}
            alt="Dr. Apurv Mehra home"
            width="250"
            height="250"
          />
        </Link>
        <button
          className="navbar2-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close menu" : "Menu"}
        </button>
        <nav id="primary-navigation" className="navbar2-links" aria-label="Main navigation" data-open={menuOpen}>
          {pages.map(({ path, label, navigationLabel }) => (
            <NavLink key={path} to={path} end onClick={() => setMenuOpen(false)}>
              {navigationLabel ?? label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
