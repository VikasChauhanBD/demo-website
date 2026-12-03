import { Link } from "react-router-dom";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <section className="home-banner" aria-labelledby="home-banner-title">
      <img
        className="home-banner-portrait"
        src="/images/portfolio/mehra-office.webp"
        alt="Dr. Apurv Mehra in his consulting room"
        width="1600"
        height="1565"
        fetchPriority="high"
      />
      <div className="home-banner-content">
        <h1 id="home-banner-title">Dr. Apurv Mehra</h1>
        <hr />
        <p className="home-banner-intro">
          Robotic joint replacement surgeon, orthopedic educator and author.
          Founder of Vidya Jeevan Orthopedics Centre.
        </p>
        <p className="home-banner-credentials">MBBS, MS, DNB (Orthopedics)</p>
        <div className="home-banner-actions">
          <Link className="portfolio-button" to="/about">
            About Dr. Mehra
          </Link>
        </div>
      </div>
    </section>
  );
}
