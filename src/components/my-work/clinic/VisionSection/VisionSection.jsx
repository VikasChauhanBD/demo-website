import { Fragment } from "react";
import { Statement } from "../../shared/WorkSections.jsx";
import "./VisionSection.css";

const visionCopy = {
  label: "Vision & philosophy",
  note: "[Clinic vision statement to be confirmed]",
  firstLine: "Understood",
  secondLine: "before",
  highlightedText: "treated.",
};

export function VisionSection() {
  return (
    <Statement
      n="01"
      tone="light"
      label={visionCopy.label}
      note={visionCopy.note}
      lines={[
        visionCopy.firstLine,
        <Fragment key="second-line">
          {visionCopy.secondLine}{" "}
          <span className="clinic-vision-accent">{visionCopy.highlightedText}</span>
        </Fragment>,
      ]}
    />
  );
}
