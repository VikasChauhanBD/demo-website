import { Link } from "react-router-dom";
import "./MeetSection.css";

const HEADING_LINES = ["The person", "behind the", "practice."];

const FACETS = [
  {
    title: "Doctor",
    description:
      "Orthopaedic and robotic joint replacement surgeon who listens first.",
  },
  {
    title: "Educator",
    description:
      "Known for a bold, engaging — and famously humorous — teaching style.",
  },
  {
    title: "Mentor",
    description:
      "Believes in people, then holds them to discipline and consistency.",
  },
  {
    title: "Entrepreneur",
    description: "Builds platforms and spaces that outlive the classroom.",
  },
];

export function Meet() {
  return (
    <section data-testid="meet-section" className="meet-section">
      <div className="meet-layout">
        <div className="meet-portrait" data-reveal>
          <img
            className="meet-main-portrait"
            src="https://cdn.dribbble.com/userupload/49867515/file/1d0a0570a10c4e9b5921de0cca0c793e.jpg"
            alt="Dr. Apurv Mehra"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="meet-content">
          <p className="label meet-eyebrow">
            <span className="meet-eyebrow-rule" aria-hidden="true" />
            Meet Dr. Apurv Mehra
          </p>
          <h2 className="meet-heading" aria-label={HEADING_LINES.join(" ")} data-reveal>
            {HEADING_LINES.map((line) => (
              <span key={line} className="meet-heading-mask">
                <span className="meet-heading-line">{line}</span>
              </span>
            ))}
          </h2>
          <p className="meet-biography" data-reveal>
            Strong personality. Bold approach. An open door. Long before the
            titles, he was a medical student who believed that discipline,
            determination and humour could change how people learn — and how
            they heal.
          </p>
          <ul className="meet-facets">
            {FACETS.map(({ title, description }, index) => (
              <li
                key={title}
                className="meet-facet"
                data-reveal
              >
                <span className="label meet-facet-number">0{index + 1}</span>
                <div>
                  <p className="meet-facet-title">{title}</p>
                  <p className="meet-facet-description">{description}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/about" className="meet-cta" data-testid="meet-cta-know-me">
            Read about Dr. Apurv Mehra
            <span className="meet-cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
