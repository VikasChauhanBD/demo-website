import { Eyebrow, IndexList, Section } from "../../shared/WorkSections";
import "./AcademiesSection.css";

export function AcademiesSection() {
  return (
    <Section tone="dark" testid="econceptual-academies">
      <Eyebrow>Specialised platforms & academies</Eyebrow>
      <div className="econceptual-academies-list">
        <IndexList
          items={[
            {
              title: "[Academy / Platform]",
              text: "[Specialty and description to be supplied]",
            },
            {
              title: "[Academy / Platform]",
              text: "[Specialty and description to be supplied]",
            },
            {
              title: "[Academy / Platform]",
              text: "[Specialty and description to be supplied]",
            },
            {
              title: "[Mobile app]",
              text: "[App Store / Play Store links to be supplied]",
            },
          ]}
        />
      </div>
    </Section>
  );
}
