import { LINKS } from "../../../../data/projects";
import { ExternalGate } from "../../shared/WorkSections";
import "./OfficialWebsiteSection.css";

export function OfficialWebsiteSection() {
  return (
    <ExternalGate name="eConceptual" href={LINKS.econceptual} testid="econceptual-external" />
  );
}
