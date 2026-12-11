import { Chapter } from "../../shared/WorkSections";
import "./RoboticReplacementSection.css";

export function RoboticReplacementSection() {
  return (
    <Chapter
      n="02"
      tone="dark"
      label="Robotic knee & hip replacement"
      fig="C2"
      figLabel="Robotic-assisted system in theatre"
      ratio="aspect-[4/3]"
      title={["Precision", "you can feel", "walking out."]}
    >
      <p>
        Robotic-assisted knee and hip replacement allows highly precise planning
        and placement, tailored to each patient's anatomy.
      </p>
      <p>
        [Clinical details, technology used and recovery pathway to be supplied
        by the clinic.]
      </p>
    </Chapter>
  );
}
