import { Chapter } from "../shared/AboutSection";
import "./AboutProfile.css";

export function AboutProfile() {
  return (
    <Chapter
      className="about-profile"
      label="Who he is"
      fig="A2"
      figLabel="Candid — lecture hall, mid-sentence"
      title={["Bold.", "Disciplined.", "Approachable."]}
    >
      <p>
        Medical students know him for his strong personality, his unique and
        humorous teaching style, and his ability to connect on a personal
        level. Patients know him for listening, communicating clearly and
        treating them with kindness and transparency.
      </p>
      <p>
        [Personal narrative paragraph — to be written with Dr. Apurv Mehra.]
      </p>
    </Chapter>
  );
}
