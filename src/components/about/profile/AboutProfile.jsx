import { Eyebrow, RevealHeading, Section } from "../shared/AboutSection";
import "./AboutProfile.css";

export function AboutProfile() {
  return (
    <Section tone="light" className="about-profile">
      <div className="about-profile-layout">
        <div className="about-profile-portrait" data-reveal>
          <img
            src="https://cdn.dribbble.com/userupload/49867520/file/499e17685f96ccd824b69809ae10b4d8.jpg"
            alt="Portrait of Dr. Apurv Mehra"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="about-profile-copy">
          <Eyebrow>Who he is</Eyebrow>
          <RevealHeading
            className="display about-section-heading about-profile-heading"
            lines={["Bold.", "Disciplined.", "Approachable."]}
          />
          <div className="about-profile-body about-fade-up" data-reveal>
            <p>
              Medical students know him for his strong personality, his unique
              and humorous teaching style, and his ability to connect on a
              personal level.
            </p>
            <p>
              Patients know him for listening, communicating clearly and
              treating them with kindness and transparency.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
