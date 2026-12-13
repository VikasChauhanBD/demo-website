import {
  Eyebrow,
  IndexList,
  MaskLines,
  Section,
} from "../../shared/WorkSections";
import "./TreatmentsSection.css";

const treatmentsCopy = {
  label: "Treatments & specialisations",
  headingLines: ["Other", "orthopaedic", "care."],
  items: [
    {
      id: "robotic-knee",
      title: "Robotic knee replacement",
      text: "Total and partial knee replacement with robotic assistance.",
    },
    {
      id: "robotic-hip",
      title: "Robotic hip replacement",
      text: "Hip replacement planned and performed with robotic precision.",
    },
    {
      id: "treatment-1",
      title: "[Treatment]",
      text: "[Description to be supplied]",
    },
    {
      id: "treatment-2",
      title: "[Treatment]",
      text: "[Description to be supplied]",
    },
    {
      id: "treatment-3",
      title: "[Treatment]",
      text: "[Description to be supplied]",
    },
  ],
};

export function TreatmentsSection() {
  return (
    <Section
      tone="slate"
      className="clinic-treatments"
      testid="clinic-treatments"
    >
      <div className="clinic-treatments-layout">
        <div>
          <Eyebrow>{treatmentsCopy.label}</Eyebrow>
          <MaskLines
            className="display clinic-treatments-heading"
            lines={treatmentsCopy.headingLines}
          />
        </div>
        <IndexList items={treatmentsCopy.items} />
      </div>
    </Section>
  );
}
