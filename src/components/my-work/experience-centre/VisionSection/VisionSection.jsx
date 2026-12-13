import { Statement } from "../../shared/WorkSections";
import "./VisionSection.css";

export function VisionSection() {
  return (
    <Statement
      tone="light"
      label="The vision behind Vidya Jeevan"
      note="[Vision statement to be confirmed]"
      lines={[
        "Vidya — knowledge.",
        <span key="2" className="experience-centre-vision-accent">
          Jeevan — life.
        </span>,
      ]}
    />
  );
}
