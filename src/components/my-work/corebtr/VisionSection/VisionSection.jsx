import { Statement } from "../../shared/WorkSections";
import "./VisionSection.css";

export function VisionSection() {
  return (
    <Statement
      tone="light"
      label="The larger vision"
      note="[Vision to be supplied]"
      lines={[
        "Better doctors,",
        <span key="2" className="corebtr-vision-outline">
          one concept
        </span>,
        "at a time.",
      ]}
    />
  );
}
