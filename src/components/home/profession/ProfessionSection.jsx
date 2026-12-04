import "./ProfessionSection.css";

export default function ProfessionSection() {
  return (
    <section className="portfolio-practice" id="profession" aria-labelledby="profession-title">
      <div className="portfolio-shell portfolio-practice-grid">
        <div className="portfolio-reveal">
          <p className="portfolio-label">His medical practice</p>
          <h2 className="portfolio-title" id="profession-title">Orthopedics &amp; robotic joint replacement.</h2>
          <p className="portfolio-intro">
            At Vidya Jeevan Orthopedics Centre in Delhi, Dr. Mehra combines advanced
            surgical technology with care guided by each patient’s needs. His practice
            includes robotic joint replacement, arthroscopy, and complex orthopedic surgery.
          </p>
          <a className="portfolio-button" href="https://drapurv.com/#vidya-jeevan-clinic">Explore His Medical Practice</a>
        </div>
        <figure className="portfolio-practice-photo portfolio-reveal">
          <img
            src="/images/portfolio/mehra-surgery.png"
            alt="Dr. Apurv Mehra with robotic equipment and his team in the operating theatre"
            width="500"
            height="500"
            loading="lazy"
          />
          <figcaption>Dr. Mehra in the operating theatre</figcaption>
        </figure>
      </div>
    </section>
  );
}
