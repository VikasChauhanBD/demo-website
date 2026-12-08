import { Link } from "react-router-dom";
import { Chapter } from "../shared/AboutSection";
import "./AboutSpecialisation.css";

export function AboutSpecialisation() {
  return (
    <Chapter
      className="about-specialisation"
      label="Specialisation"
      flip
      fig="A3"
      figLabel="Theatre — robotic-assisted knee replacement"
      title={["Robotic knee", "& hip replacement."]}
      cta={
        <Link
          to="/vidya-jeevan-clinic"
          className="about-specialisation-link"
          data-testid="about-cta-clinic"
        >
          Explore my medical practice
          <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <p>
        An orthopaedic surgeon specialising in robotic joint replacement —
        combining precision technology with honest, unhurried conversations
        about what each patient actually needs.
      </p>
    </Chapter>
  );
}
