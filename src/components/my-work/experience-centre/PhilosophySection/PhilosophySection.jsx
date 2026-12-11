import { Statement } from "../../shared/WorkSections";
import "./PhilosophySection.css";

export function PhilosophySection() {
  return (
    <Statement n="04" tone="light" label="Philosophy of the centre" note="[Philosophy to be approved]" lines={["Mentorship.", "Learning.", <span key="3" className="experience-centre-philosophy-outline">Community.</span>]} />
  );
}
