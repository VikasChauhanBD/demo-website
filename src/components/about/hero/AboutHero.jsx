import { Link } from "react-router-dom";
import "../shared/AboutSection.css";
import "./AboutHero.css";

export function AboutHero() {
  return (
    <section data-testid="page-hero" className="about-hero">
      <img
        className="about-hero-image"
        src="https://cdn.dribbble.com/userupload/49893933/file/a081c6ed2c422be6727804493a764aa2.png"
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
