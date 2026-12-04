import Photo from "../shared/Photo";
import "./ClinicAbout.css";

const officePhoto = { src: "/images/portfolio/mehra-office.webp", alt: "Dr. Apurv Mehra in his consulting room" };
const entrancePhoto = { src: "/images/portfolio/clinic.png", alt: "Reception at Vidya Jeevan Orthopaedics Clinic" };

export default function ClinicAbout() {
  return (
    <section className="vj-section vj-about" id="about-the-clinic" aria-labelledby="vj-about-title">
      <div className="portfolio-shell vj-about-grid">
        <div className="vj-about-copy">
          <header>
            <p className="portfolio-label">Vidya Jeevan Clinic · Vigyan Vihar, Delhi</p>
            <h1 className="portfolio-title" id="vj-about-title">About the Clinic</h1>
          </header>
          <p className="vj-about-lead">Orthopaedic consultations and physiotherapy, with care guided by the movements you want to get back to.</p>
          <p>Dr. Apurv Mehra founded Vidya Jeevan to bring these services together. At your consultation, he reviews your symptoms and explains your options, including whether rehabilitation or a surgical assessment is appropriate.</p>
          <a className="portfolio-button vj-primary" href="#appointments">Book an appointment</a>
        </div>

        <figure className="vj-about-main">
          <Photo photo={officePhoto} className="vj-about-portrait" priority />
          <figcaption>Dr. Apurv Mehra in his consulting room</figcaption>
        </figure>

        <figure className="vj-about-environment" data-vj-mask>
          <Photo photo={entrancePhoto} crop />
          <figcaption>Clinic reception</figcaption>
        </figure>
      </div>
    </section>
  );
}
