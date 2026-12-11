import { LINKS } from "../../../../data/projects";
import { ExternalGate } from "../../shared/WorkSections";
import "./OfficialWebsiteSection.css";

export function OfficialWebsiteSection() {
  return (
    <ExternalGate name="Vidya Jeevan" href={LINKS.vidyaJeevan} testid="experience-external" />
  );
}
