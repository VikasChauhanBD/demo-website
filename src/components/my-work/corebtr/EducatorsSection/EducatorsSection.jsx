import {
  Eyebrow,
  FadeUp,
  MaskLines,
  Placeholder,
  Section,
} from "../../shared/WorkSections";
import "./EducatorsSection.css";

const Educator = ({ name, fig, offset }) => (
  <FadeUp className={offset ? "lg:mt-32" : ""}>
    <Placeholder fig={fig} label={`Portrait — ${name}`} ratio="aspect-[4/5]" />
    <p className="display mt-6 text-5xl lg:text-6xl">{name}</p>
    <p className="label mt-3 corebtr-educators-accent">Educator — CoreBTR</p>
    <p className="mt-4 max-w-md text-white/75">
      [Profile of {name} — specialty, background and teaching approach, as
      approved by {name}.]
    </p>
  </FadeUp>
);

export function EducatorsSection() {
  return (
    <Section tone="dark" testid="corebtr-educators">
      <Eyebrow n="02">The educators</Eyebrow>
      <MaskLines
        className="display mt-8 text-[12vw] lg:text-[6vw]"
        lines={[
          "Two educators.",
          <span key="2" className="text-white/40">
            Two identities.
          </span>,
        ]}
      />
      <div className="mt-16 grid gap-16 lg:grid-cols-2">
        <Educator name="Dr. Zainab Vora" fig="CB2" />
        <Educator name="Dr. Ravi Sharma" fig="CB3" offset />
      </div>
    </Section>
  );
}
