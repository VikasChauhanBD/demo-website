import { Link } from "react-router-dom";
import { Chapter } from "../shared/AboutSection";
import "./AboutSpecialisation.css";

export function AboutSpecialisation() {
  return (
    <Chapter
      className="about-specialisation"
      label="Specialisation"
      title={["Robotic joint", "replacement"]}
      imageSrc="https://cdn.dribbble.com/userupload/49854240/file/5295dfdec20e37615fc9c29ad25d5d7d.webp"
      flip
      cta={
        <Link
          to="/vidya-jeevan-clinic"
          className="about-specialisation-link"
          data-testid="about-cta-clinic"
        >
          Explore viday jeevan clinic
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
