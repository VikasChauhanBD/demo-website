import { Link } from "react-router-dom";
import "./AboutHero.css";

export default function AboutHero() {
  return (
    <section className="about-hero" aria-labelledby="about-title">
      <div className="about-hero-layout">
        <div className="about-hero-copy">
          <p className="about-hero-eyebrow">Dr. Apurv Mehra</p>
          <h1 id="about-title">Beyond Medicine.<br />Beyond Boundaries.</h1>
          <p className="about-hero-bio">The journey of a doctor, educator, entrepreneur and visionary.</p>
          <Link className="about-hero-approach" to="/about#journey">Discover His Journey</Link>
        </div>

        <div className="about-hero-panel" aria-hidden="true" />
        <img
          className="about-hero-portrait"
          src="/images/hero/dr-apurv-mehra.png"
          alt="Dr. Apurv Mehra"
          width="600"
          height="600"
          fetchPriority="high"
        />

        <div className="about-hero-join" aria-hidden="true" />
        <div className="about-hero-feature">
          <img src="/images/about/robotic-surgery.jpg" alt="" width="1600" height="1200" />
          <Link className="about-hero-feature-link" to="/about#specialities">
            Explore His Specialisations
          </Link>
        </div>
      </div>
    </section>
  );
}
