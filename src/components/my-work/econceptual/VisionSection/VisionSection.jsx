import { Statement } from "../../shared/WorkSections";
import "./VisionSection.css";

export function VisionSection() {
  return (
    <Statement n="01" tone="light" label="The vision" note="[Vision statement to be confirmed]" lines={["Concepts", <span key="2">over <span className="econceptual-vision-outline">cramming.</span></span>]} />
  );
}
