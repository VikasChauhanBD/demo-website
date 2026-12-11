import { PageHero } from "../../shared/WorkSections";
import "./HeroSection.css";

export function HeroSection() {
  return (
    <PageHero crumb="My Work / Pharmacology by Dr. GRG" index="W06" title={["Pharma-", "cology", <span key="g" className="pharmacology-hero-accent">by Dr. GRG.</span>]} fig="P1" figLabel="Pharmacology session — classroom"
      intro="A specialised Pharmacology learning platform." />
  );
}
