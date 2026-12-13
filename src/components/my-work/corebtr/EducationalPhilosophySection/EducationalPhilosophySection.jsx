import { Statement } from "../../shared/WorkSections";
import "./EducationalPhilosophySection.css";

export function EducationalPhilosophySection() {
  return (
    <Statement
      tone="light"
      label="Educational philosophy"
      note="[Philosophy to be confirmed with the CoreBTR team]"
      lines={[
        "Revise",
        <span key="2">
          to the{" "}
          <span className="corebtr-educational-philosophy-accent">core.</span>
        </span>,
      ]}
    />
  );
}
