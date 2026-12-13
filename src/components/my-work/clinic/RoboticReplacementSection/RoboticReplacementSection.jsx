import { Chapter } from "../../shared/WorkSections";
import "./RoboticReplacementSection.css";

const roboticReplacementCopy = {
  label: "Robotic knee & hip replacement",
  imageSrc:
    "https://cdn.dribbble.com/userupload/49854242/file/52f4364e4bb684651251aab8cd04de46.webp",
  imageAlt: "",
  headingLines: ["Precision", "you can feel", "walking out."],
  description:
    "Robotic-assisted knee and hip replacement allows highly precise planning and placement, tailored to each patient's anatomy.",
  note: "[Clinical details, technology used and recovery pathway to be supplied by the clinic.]",
};

export function RoboticReplacementSection() {
  return (
    <Chapter
      tone="dark"
      className="clinic-robotic-replacement"
      label={roboticReplacementCopy.label}
      image={
        <img
          className="clinic-robotic-replacement-image"
          src={roboticReplacementCopy.imageSrc}
          alt={roboticReplacementCopy.imageAlt}
          loading="lazy"
        />
      }
      title={roboticReplacementCopy.headingLines}
    >
      <p>{roboticReplacementCopy.description}</p>
      {roboticReplacementCopy.note && <p>{roboticReplacementCopy.note}</p>}
    </Chapter>
  );
}
