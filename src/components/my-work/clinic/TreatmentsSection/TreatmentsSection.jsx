import {
  Eyebrow,
  IndexList,
  MaskLines,
  Section,
} from "../../shared/WorkSections";
import "./TreatmentsSection.css";

export function TreatmentsSection() {
  return (
    <Section tone="slate" testid="clinic-treatments">
      <div className="clinic-treatments-layout grid lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow n="03">Treatments & specialisations</Eyebrow>
          <MaskLines
            className="display mt-8 text-5xl lg:text-6xl"
            lines={["Other", "orthopaedic", "care."]}
          />
        </div>
        <div className="lg:col-span-8">
          <IndexList
            items={[
              {
                title: "Robotic knee replacement",
                text: "Total and partial knee replacement with robotic assistance.",
              },
              {
                title: "Robotic hip replacement",
                text: "Hip replacement planned and performed with robotic precision.",
              },
              { title: "[Treatment]", text: "[Description to be supplied]" },
              { title: "[Treatment]", text: "[Description to be supplied]" },
              { title: "[Treatment]", text: "[Description to be supplied]" },
            ]}
          />
        </div>
      </div>
    </Section>
  );
}
