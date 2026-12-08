import "./MarqueeSection.css";

const WORDS = ["Mentor", "Author", "Speaker", "Founder", "Orthopedician"];

export const Marquee = () => (
  <section data-testid="editorial-marquee" className="home-marquee">
    <div className="marquee-track">
      {[false, true].map((duplicate) => (
        <div
          key={String(duplicate)}
          className="marquee-row"
          aria-hidden={duplicate}
        >
          {WORDS.map((word, index) => (
            <span key={word} className="marquee-item">
              <span
                className={`display marquee-word ${index % 2 ? "text-outline-white" : ""}`}
              >
                {word}
              </span>
              <span className="marquee-divider" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </section>
);
