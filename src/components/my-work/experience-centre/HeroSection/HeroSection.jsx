import { PageHero } from "../../shared/WorkSections";
import "./HeroSection.css";

export function HeroSection() {
  return (
    <PageHero crumb="My Work / Vidya Jeevan Experience Centre" index="W03" title={["A place", "to belong,", <span key="l" className="experience-centre-hero-accent">learn, grow.</span>]} fig="E1" figLabel="Experience Centre — the main space"
      intro="A learning environment built around Dr. Apurv Mehra's educational vision and the contribution of his father, Mr. Arun Mehra." />
  );
}
