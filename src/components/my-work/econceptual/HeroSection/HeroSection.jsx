import { PageHero } from "../../shared/WorkSections";
import "./HeroSection.css";

export function HeroSection() {
  return (
    <PageHero crumb="My Work / eConceptual" index="W04" title={[<span key="e"><span className="econceptual-hero-accent">e</span>Concep-</span>, "tual."]} fig="EC1" figLabel="eConceptual — live lecture / studio"
      intro="A medical education ecosystem for postgraduate residents — built to make concepts click, not just to cover a syllabus." />
  );
}
