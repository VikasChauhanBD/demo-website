import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import { AboutHero } from "../components/about/hero/AboutHero";
import "../components/about/quote/AboutQuote.css";
import { AboutProfile } from "../components/about/profile/AboutProfile";
import { AboutTimeline } from "../components/about/timeline/AboutTimeline";
import { AboutVentures } from "../components/about/ventures/AboutVentures";
import { AboutRoles } from "../components/about/roles/AboutRoles";
import { AboutBooks } from "../components/about/books/AboutBooks";
import { AboutSpecialisation } from "../components/about/specialisation/AboutSpecialisation";
import { AboutPhilosophy } from "../components/about/philosophy/AboutPhilosophy";
import { AboutGallery } from "../components/about/gallery/AboutGallery";

export default function About() {
  const pageRef = useRevealOnScroll();

  return (
    <div ref={pageRef} data-testid="about-page">
      <AboutHero />
      <section className="about-quote" aria-labelledby="about-quote-heading">
        <div className="about-quote-content">
          <h2 id="about-quote-heading" className="about-quote-text">
            Dr. S. M. Tuli on Dr. Apurv Mehra
          </h2>
          <p className="about-quote-label">Quote to come</p>
        </div>
      </section>
      <AboutProfile />
      <AboutTimeline />
      <AboutVentures />
      <section className="about-quote" aria-labelledby="about-legacy-quote">
        <div className="about-quote-content">
          <h2 id="about-legacy-quote" className="about-quote-text">
            Quote to come
          </h2>
        </div>
      </section>
      <AboutRoles />
      <AboutBooks />
      <AboutSpecialisation />
      <AboutPhilosophy />
      <AboutGallery />
    </div>
  );
}
