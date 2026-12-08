import "./HeroSection.css";

export function Hero() {
  return (
    <section className="home-hero" data-testid="hero-section">
      <div className="hero-container">
        <div className="label hero-credentials">
          <p>— Orthopaedic &amp; Robotic Joint Replacement Surgeon</p>
          <p>Educator / Founder / Speaker</p>
        </div>

        <div className="hero-headline">
          <p className="display hero-honorific" aria-hidden="true">Dr.</p>
          <h1
            className="display hero-name hero-first-name"
            aria-label="Dr. Apurv Mehra"
            data-testid="hero-name"
          >
            <span>APURV</span>
          </h1>
          <div className="hero-portrait">
            <img
              className="hero-section-image"
              src="https://cdn.dribbble.com/userupload/49868920/file/013854edd11877a3261566edc26b54d5.png"
              alt="Dr. Apurv Mehra"
              width={600}
              height={600}
              data-testid="hero-portrait"
              fetchPriority="high"
            />
          </div>
          <p className="display hero-name hero-surname" aria-hidden="true">
            <span>MEHRA</span>
          </p>
        </div>
      </div>
    </section>
  );
}
