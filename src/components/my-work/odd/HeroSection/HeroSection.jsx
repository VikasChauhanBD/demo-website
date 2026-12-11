import { PageHero } from "../../shared/WorkSections";
import "./HeroSection.css";

export function HeroSection() {
  return (
    <PageHero crumb="My Work / ODD" index="W02" title={[<span key="o" className="text-[16vw] lg:text-[16vw]">ODD<span className="odd-hero-accent">.</span></span>]} fig="O1" figLabel="ODD — documentary, audience in the moment"
      intro="His educational and motivational initiative. [Full introduction to ODD — its name, meaning and format — to be supplied. We have not assumed what ODD stands for.]" />
  );
}
