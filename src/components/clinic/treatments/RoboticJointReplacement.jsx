import Photo from "../shared/Photo";
import { surgeryPhoto } from "./TreatmentDirectory";
import "./RoboticJointReplacement.css";


const roboticSteps = [
  ["Personalised assessment", "The consultation starts with your symptoms, medical history and the activities you want to return to."],
  ["Advanced surgical planning", "The surgeon evaluates the joint and plans bone preparation and implant positioning for the individual case."],
  ["Robotic-assisted surgery", "When appropriate, robotic assistance helps the surgeon carry out the plan during knee replacement."],
];

export default function RoboticJointReplacement() {
  return (
    <div className="portfolio-shell vj-robotic" id="robotic-joint-replacement">
      <div data-vj-mask><Photo photo={surgeryPhoto} className="vj-robotic-photo" /></div>
      <div className="vj-robotic-copy">
        <p className="portfolio-label">Robotic joint replacement</p>
        <h3 className="portfolio-title">The intersection of expertise and technology.</h3>
        <dl className="vj-robotic-steps">
          {roboticSteps.map(([title, description]) => (
            <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
          ))}
        </dl>
      </div>
    </div>
  );
}
