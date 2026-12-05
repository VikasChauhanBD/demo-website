import "./ProfessionSection.css";

export default function ProfessionSection() {
  return (
    <section className="portfolio-practice" id="profession" aria-labelledby="profession-title">
      <div className="portfolio-shell portfolio-practice-layout">
        <header className="portfolio-practice-copy">
          <p className="portfolio-label">His medical practice</p>
          <h2 className="portfolio-title" id="profession-title">Orthopedic surgery in Delhi</h2>
          <p className="portfolio-intro">
            At Vidya Jeevan Orthopedics Centre, Dr. Mehra combines advanced surgical
            technology with care guided by each patient’s needs.
          </p>
        </header>

        <img
          className="portfolio-practice-photo"
          src="/images/about/robotic-surgery.jpg"
          alt="Dr. Apurv Mehra and his team performing surgery"
          width="1600"
          height="1200"
          loading="lazy"
        />

        <div className="portfolio-practice-specialties">
          <h3>Practice specialties</h3>
          <ul>
            <li>Robotic joint replacement</li>
            <li>Arthroscopy</li>
            <li>Complex orthopedic surgery</li>
          </ul>
        </div>

        <a className="portfolio-practice-link" href="https://drapurv.com/#vidya-jeevan-clinic">
          Explore His Medical Practice <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
