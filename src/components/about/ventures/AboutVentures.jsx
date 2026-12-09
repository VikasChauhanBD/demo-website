import { Link } from "react-router-dom";
import { VENTURES } from "../../../data/projects";
import { RevealHeading } from "../shared/AboutSection";
import "./AboutVentures.css";

export function AboutVentures() {
  return (
    <section
      className="about-ventures"
      aria-labelledby="about-ventures-heading"
    >
      <div className="about-container">
        <RevealHeading
          id="about-ventures-heading"
          className="display about-section-heading about-ventures__heading"
          lines={[
            <span key="mentors">
              Guided By His Mentors,{" "}
              <span className="about-ventures__heading-accent">
                Honouring Their Legacy.
              </span>
            </span>,
          ]}
        />
      </div>
      {VENTURES.map(({ slug, name, tag, line, image, to }) => (
        <article className="about-ventures__row" key={slug}>
          <div className="about-ventures__image">
            <img src={image} alt="" loading="lazy" decoding="async" />
          </div>
          <div className="about-ventures__content">
            <p className="label about-ventures__category">{tag}</p>
            <h3 className="display about-ventures__title">{name}</h3>
            <p className="about-ventures__description">{line}</p>
            <Link className="about-ventures__link" to={to}>
              Explore {name}
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}
