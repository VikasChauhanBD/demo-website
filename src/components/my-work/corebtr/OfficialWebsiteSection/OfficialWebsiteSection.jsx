import { LINKS } from "../../../../data/projects";
import { ExternalGate } from "../../shared/WorkSections";
import "./OfficialWebsiteSection.css";

export function OfficialWebsiteSection() {
  return (
    <ExternalGate name="CoreBTR" href={LINKS.corebtr} testid="corebtr-external" />
  );
}
