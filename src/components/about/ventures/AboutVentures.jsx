import { RevealHeading } from "../shared/AboutSection";
import "./AboutVentures.css";

const MENTORS = ["Mentor 1", "Mentor 2", "Mentor 3"];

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
      {MENTORS.map((name) => (
        <article className="about-ventures__row" key={name}>
          <div className="about-ventures__image hatch" aria-hidden="true" />
          <div className="about-ventures__content">
            <h3 className="display about-ventures__title">{name}</h3>
          </div>
        </article>
      ))}
    </section>
  );
}
