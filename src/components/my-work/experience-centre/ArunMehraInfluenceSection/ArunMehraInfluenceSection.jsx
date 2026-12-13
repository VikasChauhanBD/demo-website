import {
  Eyebrow,
  FadeUp,
  MaskLines,
  Placeholder,
  Section,
} from "../../shared/WorkSections";
import "./ArunMehraInfluenceSection.css";

export function ArunMehraInfluenceSection() {
  return (
    <Section tone="slate" testid="experience-father">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Placeholder
            fig="E3"
            label="Portrait — Mr. Arun Mehra"
            ratio="aspect-[3/4]"
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-20">
          <Eyebrow>The influence of Mr. Arun Mehra</Eyebrow>
          <MaskLines
            className="display mt-8 text-[13vw] lg:text-[6.5vw]"
            lines={[
              "A father's",
              <span
                key="2"
                className="experience-centre-arun-mehra-influence-accent"
              >
                foundation.
              </span>,
            ]}
          />
          <FadeUp className="mt-8 space-y-4 text-lg leading-relaxed text-white/80">
            <p>
              [The contribution and influence of Mr. Arun Mehra — his values,
              his role in Vidya Jeevan, and his legacy. To be written with the
              family.]
            </p>
          </FadeUp>
        </div>
      </div>
    </Section>
  );
}
