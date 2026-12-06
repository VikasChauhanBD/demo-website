import { Link } from "react-router-dom";
import { projects } from "../../../data/projects";
import "./Footer.css";

const socialLinks = [
  ["Instagram", "https://www.instagram.com/apurv.mehra/"],
  ["YouTube", "https://www.youtube.com/channel/UCGwlKO8kzkcc6Bt1u-wsppQ"],
  ["LinkedIn", "https://www.linkedin.com/in/dr-apurv-mehra-22998917a/"],
  ["Facebook", "https://www.facebook.com/drapurvmehra/"],
];

export default function Footer() {
  return (
    <footer className="personal-footer">
      <div className="personal-footer-inner">
        <div className="personal-footer-grid">
          {/* Brand Information */}
          <div className="personal-footer-intro">
            <Link className="personal-footer-name" to="/">
              Dr. Apurv Mehra
            </Link>

            <p>
              Orthopedic and robotic joint replacement surgeon, medical educator
              and author.
            </p>

            <ul className="personal-footer-social" aria-label="Social media">
              {socialLinks.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <nav aria-label="Footer navigation">
            <h2>Explore</h2>

            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/clinic">Clinic</Link>
              </li>
              <li>
                <Link to="/initiatives">Initiatives</Link>
              </li>
              <li>
                <Link to="/mentors">Mentors</Link>
              </li>
              <li>
                <Link to="/students">Students</Link>
              </li>
              <li>
                <Link to="/gallery">Gallery</Link>
              </li>
            </ul>
          </nav>

          {/* Projects */}
          <nav aria-label="Project links">
            <h2>Projects</h2>

            <ul>
              {projects.map(({ id, name, shortName, to }) => (
                <li key={id}>
                  <Link to={to}>{shortName || name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2>Contact</h2>

            <address>
              Vidya Jeevan Orthopedics Centre
              <br />
              28 Vigyan Vihar, Surajmal Vihar
              <br />
              Delhi 110092, India
            </address>

            <a
              className="personal-footer-contact"
              href="https://linktr.ee/drapurvmehra"
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultations &amp; appointments
            </a>
          </div>
        </div>

        {/* Copyright */}
        <p className="personal-footer-copyright">
          © {new Date().getFullYear()} Dr. Apurv Mehra. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
