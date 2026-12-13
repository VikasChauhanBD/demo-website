import { Eyebrow, FadeUp, MaskLines, Section } from "../../shared/WorkSections";
import "./EducationPurposeSection.css";

export function EducationPurposeSection() {
  return (
    <Section tone="slate" testid="econceptual-purpose">
      <div className="econceptual-purpose-layout grid lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Purpose in medical education</Eyebrow>
          <MaskLines
            className="display mt-8 text-6xl lg:text-7xl"
            lines={["Built for", "residents."]}
          />
        </div>
        <FadeUp className="text-lg leading-relaxed text-white/80 lg:col-span-6 lg:col-start-7 lg:pt-20">
          <p>
            [Purpose of eConceptual for postgraduate residents — content
            pending.]
          </p>
        </FadeUp>
      </div>
    </Section>
  );
}
