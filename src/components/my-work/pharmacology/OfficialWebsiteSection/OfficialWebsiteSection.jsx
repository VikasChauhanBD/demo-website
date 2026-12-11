import { LINKS } from "../../../../data/projects";
import { ExternalGate } from "../../shared/WorkSections";
import "./OfficialWebsiteSection.css";

export function OfficialWebsiteSection() {
  return (
    <ExternalGate name="Dr. GRG" href={LINKS.pharmacology} testid="pharmacology-external" />
  );
}
