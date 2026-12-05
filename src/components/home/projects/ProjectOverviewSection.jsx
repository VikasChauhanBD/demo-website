import { projects } from "../../../data/projects";
import "./ProjectOverviewSection.css";

const assetPath = "/images/portfolio/";

export default function ProjectOverviewSection() {
  return (
    <section className="portfolio-projects" id="project-overview" aria-labelledby="project-overview-title">
      <div className="portfolio-shell">
        <header className="portfolio-projects-heading portfolio-reveal">
          <p className="portfolio-label">His projects</p>
          <h2 className="portfolio-title" id="project-overview-title">Ideas That Became Institutions</h2>
        </header>
        <div className="portfolio-project-list">
          {projects.map(({ id, name, website, description, image, imageAlt, logo, logoURL, logoAlt }) => (
            <article className={`portfolio-project portfolio-project--${id} portfolio-reveal`} key={id}>
              <div className="portfolio-project-image">
                <img src={assetPath + image} alt={imageAlt} loading="lazy" />
              </div>
              <div className="portfolio-project-copy">
                {(logoURL || logo) && (
                  <img className="portfolio-project-logo" src={logoURL || assetPath + logo} alt={logoAlt ?? ""} loading="lazy" />
                )}
                <h3>{name}</h3>
                <p>{description}</p>
                <a className="portfolio-project-link" href={website} aria-label={`Explore Project: ${name}`}>
                  Explore Project
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
