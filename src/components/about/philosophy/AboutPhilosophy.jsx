import { Eyebrow, RevealHeading, Section } from "../shared/AboutSection";
import "./AboutPhilosophy.css";

export function AboutPhilosophy() {
  return (
    <Section>
      <Eyebrow>Philosophy — medicine, teaching, life</Eyebrow>
      <RevealHeading
        className="display about-philosophy-heading"
        lines={[
          "Heal with honesty.",
          <span key="teach" className="about-philosophy-accent">Teach with joy.</span>,
          <span key="live" className="text-outline-white">Live with discipline.</span>,
        ]}
      />
      <p className="label about-philosophy-note">
        [Philosophy statements to be approved by Dr. Apurv Mehra]
      </p>
    </Section>
  );
}
