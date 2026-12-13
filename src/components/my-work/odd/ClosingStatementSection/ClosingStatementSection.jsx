import { Statement } from "../../shared/WorkSections";
import "./ClosingStatementSection.css";

export function ClosingStatementSection() {
  return (
    <Statement
      tone="light"
      label="The journey continues"
      lines={[
        "Every ending",
        <span key="2">
          is an <span className="odd-closing-statement-accent">opening.</span>
        </span>,
      ]}
      note="[Concluding message to be approved]"
    />
  );
}
