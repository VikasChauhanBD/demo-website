import { Statement } from "../../shared/WorkSections";
import "./ImpactSection.css";

export function ImpactSection() {
  return (
    <Statement
      tone="dark"
      label="Significance & impact"
      note="[Impact figures and statement to be supplied — none are assumed]"
      lines={[
        "[Impact",
        <span key="2" className="odd-impact-accent">
          statement
        </span>,
        <span key="3" className="odd-impact-outline">
          pending.]
        </span>,
      ]}
    />
  );
}
