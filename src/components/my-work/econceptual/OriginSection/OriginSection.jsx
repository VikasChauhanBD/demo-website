import { Chapter } from "../../shared/WorkSections";
import "./OriginSection.css";

export function OriginSection() {
  return (
    <Chapter
      tone="dark"
      label="Origin & evolution"
      fig="EC2"
      figLabel="Early days — recording setup"
      title={[
        "From a",
        "classroom to",
        <span key="e" className="econceptual-origin-accent">
          an ecosystem.
        </span>,
      ]}
    >
      <p>
        [How eConceptual began and evolved — key milestones to be supplied.]
      </p>
    </Chapter>
  );
}
