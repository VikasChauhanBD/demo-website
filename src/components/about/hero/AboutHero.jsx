import { Link } from "react-router-dom";
import "../shared/AboutSection.css";
import "./AboutHero.css";

export function AboutHero() {
  return (
    <section data-testid="page-hero" className="about-hero">
      <img
        className="about-hero-image"
        src="https://cdn.dribbble.com/userupload/49854248/file/26b0c2f95e6ee1bb23f2d0eea3faa2de.jpg"
        alt=""
        fetchPriority="high"
      />
      <div className="about-container about-hero-container">
        <p className="label about-hero-crumb">
          <Link
            to="/"
            className="about-hero-home"
            data-testid="breadcrumb-home"
          >
            Index
          </Link>{" "}
          <span className="about-hero-accent">/</span> About
        </p>
        <div className="about-hero-copy">
          <h1
            className="display about-section-heading about-hero-heading"
            data-testid="page-hero-title"
          >
            The Many Chapters of <br />
            <span className="about-hero-accent">DR. APURV MEHRA</span>
          </h1>
          <p className="about-hero-description">
            A doctor by profession. An educator by choice. An entrepreneur by
            instinct.
          </p>
        </div>
      </div>
    </section>
  );
}
