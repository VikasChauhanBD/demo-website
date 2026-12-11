import { PageHero } from "../../shared/WorkSections";
import "./HeroSection.css";

export function HeroSection() {
  return (
    <PageHero
      crumb="My Work / CoreBTR"
      index="W05"
      title={[
        "Core",
        <span key="b" className="corebtr-hero-accent">
          BTR.
        </span>,
      ]}
      fig="CB1"
      figLabel="CoreBTR — learning platform in use"
      intro="A medical learning and revision platform associated with Dr. Zainab Vora and Dr. Ravi Sharma."
    />
  );
}
