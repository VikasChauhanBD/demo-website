import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../../assets/images/logo.png";
import { NAV, VENTURES } from "../../../data/projects";
import "./Navbar.css";

const MAIN_LINKS = NAV.filter(({ work }) => !work);
const SCROLL_DOWN_HIDE_OFFSET = 240;
const SOLID_HEADER_OFFSET = 40;

function WorkPanel({ open, onClose }) {
  return (
    <div
      id="navbar-work-panel"
      className="navbar-work-panel"
      data-testid={open ? "nav-work-panel" : undefined}
      data-open={open}
      inert={!open}
    >
      <div className="navbar-work-layout">
        <div>
          <p className="label navbar-work-index">My Work / Index</p>
          <p className="display navbar-work-title">
            Six expressions.<br />
            <span>One purpose.</span>
          </p>
        </div>
        <ul className="navbar-work-list">
          {VENTURES.map(({ slug, to, n, name }) => (
            <li key={slug}>
              <Link
                to={to}
                onClick={onClose}
                data-testid={`nav-work-${slug}`}
                className="navbar-work-link"
              >
                <span className="label navbar-work-number">{n}</span>
                <span className="navbar-work-name">{name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileMenu({ open, onClose }) {
  return (
    <div
      id="navbar-mobile-menu"
      className="navbar-mobile-menu"
      data-testid={open ? "mobile-menu" : undefined}
      data-open={open}
      inert={!open}
    >
      <nav className="navbar-mobile-links" aria-label="Mobile navigation">
        {MAIN_LINKS.map(({ to, label }, index) => (
          <NavLink
            key={to}
            to={to}
            end
            onClick={onClose}
            data-testid={`mobile-nav-${label.toLowerCase()}`}
            className="display navbar-mobile-link"
          >
            <span className="label navbar-mobile-number" aria-hidden="true">
              0{index + 1}
            </span>
            {label}
          </NavLink>
        ))}
      </nav>

      <p className="label navbar-mobile-work-title">My Work</p>
      <ul className="navbar-mobile-work-list">
        {VENTURES.map(({ slug, to, n, name }) => (
          <li key={slug}>
            <Link
              to={to}
              onClick={onClose}
              data-testid={`mobile-work-${slug}`}
              className="navbar-mobile-work-link"
            >
              <span className="label navbar-mobile-number">{n}</span>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Navbar() {
  const { pathname, key } = useLocation();
  const [scroll, setScroll] = useState({ hidden: false, solid: false });
  const [menu, setMenu] = useState(null);
  const [menuLocation, setMenuLocation] = useState(key);
  const workButton = useRef(null);
  const mobileButton = useRef(null);

  if (menuLocation !== key) {
    setMenuLocation(key);
    setMenu(null);
  }

  const workOpen = menu === "work";
  const mobileOpen = menu === "mobile";
  const inWork = VENTURES.some(({ to }) => to === pathname);
  const closeMenu = () => setMenu(null);

  useEffect(() => {
    let previousY = Math.max(0, window.scrollY);

    function updateHeader() {
      const y = Math.max(0, window.scrollY);
      const hidden = y > previousY && y > SCROLL_DOWN_HIDE_OFFSET;
      const solid = y > SOLID_HEADER_OFFSET;
      previousY = y;
      setScroll((current) => (
        current.hidden === hidden && current.solid === solid ? current : { hidden, solid }
      ));
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  function handleEscape(event) {
    if (event.key !== "Escape" || !menu) return;
    event.preventDefault();
    (workOpen ? workButton : mobileButton).current?.focus();
    closeMenu();
  }

  return (
    <header
      className="site-navbar"
      data-testid="site-header"
      data-hidden={scroll.hidden && !menu}
      data-solid={scroll.solid || Boolean(menu)}
      onMouseLeave={() => {
        if (workOpen && !document.activeElement?.closest("#navbar-work-panel")) closeMenu();
      }}
      onKeyDown={handleEscape}
    >
      <div className="navbar-container">
        <Link to="/" data-testid="nav-logo" aria-label="Apurv Mehra home" onClick={closeMenu}>
          <img className="navbar-logo" src={logo} alt="" width={253} height={278} />
        </Link>

        <nav className="navbar-desktop-links" aria-label="Main navigation">
          {NAV.map(({ label, to, work }) =>
            work ? (
              <button
                key="work"
                ref={workButton}
                type="button"
                onMouseEnter={() => setMenu("work")}
                onClick={() => setMenu(workOpen ? null : "work")}
                data-testid="nav-my-work"
                data-current={inWork}
                className="label navbar-link"
                aria-expanded={workOpen}
                aria-controls="navbar-work-panel"
              >
                My Work
              </button>
            ) : (
              <NavLink
                key={to}
                to={to}
                end
                className="label navbar-link"
                data-testid={`nav-${label.toLowerCase()}`}
                onMouseEnter={closeMenu}
                onClick={closeMenu}
              >
                {label}
              </NavLink>
            ),
          )}
        </nav>

        <Link to="/contact" data-testid="nav-book-cta" className="navbar-book-link" onClick={closeMenu}>
          Book a consult
        </Link>
        <button
          ref={mobileButton}
          type="button"
          onClick={() => setMenu(mobileOpen ? null : "mobile")}
          data-testid="mobile-menu-toggle"
          className="navbar-menu-toggle"
          aria-label={mobileOpen ? "Close menu" : "Menu"}
          aria-expanded={mobileOpen}
          aria-controls="navbar-mobile-menu"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
      <WorkPanel open={workOpen} onClose={closeMenu} />
      <MobileMenu open={mobileOpen} onClose={closeMenu} />
    </header>
  );
}
