import { Statement } from "../../shared/WorkSections";
import "./PlatformOverviewSection.css";

export function PlatformOverviewSection() {
  return (
    <Statement
      tone="light"
      label="About the platform"
      note="[Platform description and educator profile to be supplied]"
      lines={[
        "One subject.",
        <span key="2" className="pharmacology-platform-overview-accent">
          Mastered.
        </span>,
      ]}
    />
  );
}
