import { Link } from "react-router-dom";
import "./MeetSection.css";

export default function MeetSection() {
  return (
    <section className="portfolio-meet" id="meet" aria-labelledby="meet-title">
      <div className="portfolio-shell portfolio-meet-grid">
        <figure className="portfolio-meet-photo portfolio-reveal">
          <img
            src="/images/portfolio/mehra-office.webp"
            alt="Dr. Apurv Mehra seated in his consulting room"
            width="1600"
            height="1565"
            loading="lazy"
          />
        </figure>
        <div className="portfolio-meet-copy portfolio-reveal">
          <p className="portfolio-label">Meet Dr. Apurv Mehra</p>
          <h2 className="portfolio-title" id="meet-title">A surgeon’s precision.<br />A teacher’s instinct.</h2>
          <p className="portfolio-intro">
            In the operating theatre, Dr. Mehra specialises in orthopedics and robotic
            joint replacement. In the classroom, he brings that same clinical perspective
            to the decisions young doctors are learning to make.
          </p>
          <dl className="portfolio-roles">
            <div><dt>Surgeon</dt><dd>Founder of Vidya Jeevan Orthopedics Centre.</dd></div>
            <div><dt>Educator &amp; entrepreneur</dt><dd>Founder of eConceptual and the Vidya Jeevan Experience Centre.</dd></div>
            <div><dt>Author &amp; speaker</dt><dd>Author of the bestselling <i>Orthopedics Quick Review</i> and the voice behind Ortho Dhoom Dhadaka.</dd></div>
          </dl>
          <Link className="portfolio-button" to="/about">Discover His Journey</Link>
        </div>
      </div>
    </section>
  );
}
