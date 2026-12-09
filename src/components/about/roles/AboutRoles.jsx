import { VENTURES } from "../../../data/projects";
import { Eyebrow, RevealHeading, Section } from "../shared/AboutSection";
import "./AboutRoles.css";

const ROLES = [
  {
    title: "Surgeon",
    venture: "clinic",
    description: "Orthopaedic care and robotic-assisted knee and hip replacement.",
  },
  {
    title: "Educator",
    venture: "econceptual",
    description: "Teaching and learning resources for postgraduate medical residents.",
  },
  {
    title: "Entrepreneur",
    venture: "experience",
    description: "Building initiatives that bring healthcare and medical education together.",
  },
  {
    title: "Mentor",
    venture: "odd",
    description: "Supporting medical students through teaching, motivation and personal connection.",
  },
];

export function AboutRoles() {
  return (
    <Section tone="light" className="about-roles" testid="about-roles">
      <header className="about-roles__header">
        <div>
          <Eyebrow>Principles he lives</Eyebrow>
          <RevealHeading
            className="display about-section-heading about-roles__heading"
            lines={["Four roles"]}
          />
        </div>
        <p className="about-roles__intro">
          Dr. Apurv Mehra’s work spans orthopaedic care, medical education,
          entrepreneurship and mentorship.
        </p>
      </header>
      <div className="about-roles__grid">
        {ROLES.map(({ title, description, venture }, index) => (
          <article className="about-roles__card" key={title} tabIndex={0}>
            <img
              className="about-roles__card-image"
              src={VENTURES.find(({ slug }) => slug === venture).image}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span className="about-roles__number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="about-roles__title">{title}</h3>
            <p className="about-roles__description">{description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
