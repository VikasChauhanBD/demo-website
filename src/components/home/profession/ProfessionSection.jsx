import { Link } from "react-router-dom";
import "./ProfessionSection.css";

const STATS = [
  ["[15]+", "Years in practice", "years"],
  ["[0000]+", "Joint procedures", "joint"],
  ["[MS Ortho]", "Qualification", "qualification"],
  ["[Hospital]", "Affiliation", "affiliation"],
];

const EXPERTISE = [
  "Robotic Knee Replacement",
  "His Treatment Procedures",
  "Robotic Hip Replacement",
  "Joint Replacement Surgery",
  "Other Orthopaedic Care",
];

export function Doctor() {
  return (
    <section data-testid="doctor-section" className="profession-section">
      <header className="profession-header">
        <p className="label profession-eyebrow">
          <span className="profession-eyebrow-rule" aria-hidden="true" />
          The Doctor
        </p>
        <h2 className="profession-heading" data-reveal>
          <span className="profession-heading-mask">
            <span className="profession-heading-line">
              Precision <span className="profession-heading-continuation">with care.</span>
            </span>
          </span>
        </h2>
      </header>

      <div className="profession-layout">
        <div className="profession-introduction" data-reveal>
          <p className="profession-summary">
            An orthopaedic surgeon and robotic joint replacement specialist —
            patients describe accurate diagnosis, transparent advice and the
            feeling of being genuinely understood.
          </p>
          <dl className="profession-stats">
            {STATS.map(([value, label, id]) => (
              <div
                key={id}
                className="profession-stat"
                data-testid={`doctor-stat-${id}`}
              >
                <dt className="profession-stat-value">{value}</dt>
                <dd className="label profession-stat-label">{label}</dd>
              </div>
            ))}
          </dl>
          <p className="label profession-stat-note">
            Bracketed figures are placeholders — to be verified.
          </p>
          <Link
            to="/vidya-jeevan-clinic"
            className="profession-cta"
            data-testid="doctor-cta-practice"
          >
            Explore his medical practice
            <span className="profession-cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>

        <div className="profession-expertise">
          <figure className="profession-photo" data-testid="placeholder-fig-04" data-reveal>
            <img
              src="https://cdn.dribbble.com/userupload/49854240/file/5295dfdec20e37615fc9c29ad25d5d7d.webp"
              alt=""
              loading="lazy"
              decoding="async"
            />
            <figcaption className="profession-photo-description">
              [Dr. Apurv Mehra in theatre with robotic system — documentary]
            </figcaption>
          </figure>
          <ul className="profession-expertise-list">
            {EXPERTISE.map((title, index) => (
              <li
                key={title}
                className="profession-expertise-item"
                data-testid={`expertise-${index}`}
              >
                <span className="profession-expertise-title">{title}</span>
                <span className="label profession-expertise-number">
                  0{index + 1}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
