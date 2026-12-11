import { Voices } from "../../shared/WorkSections";
import "./PatientTestimonialsSection.css";

export function PatientTestimonialsSection() {
  return (
    <Voices
      source="patient"
      label="Patient testimonials"
      n="05"
      testid="clinic-voices"
    />
  );
}
