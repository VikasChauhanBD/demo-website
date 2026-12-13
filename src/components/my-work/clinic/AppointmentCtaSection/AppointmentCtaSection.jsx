import { Arrow, MaskLines } from "../../shared/WorkSections";
import "./AppointmentCtaSection.css";

const appointmentCopy = {
  headingLines: ["Book a", "consultation."],
  linkLabel: "Request an appointment",
  linkTo: "/contact",
};

export function AppointmentCtaSection() {
  return (
    <section
      className="clinic-appointment-cta"
      data-testid="clinic-appointment-cta"
    >
      <div className="clinic-appointment-cta-layout">
        <MaskLines
          className="display clinic-appointment-cta-title"
          lines={appointmentCopy.headingLines}
        />
        <Arrow to={appointmentCopy.linkTo} tone="light" testid="clinic-cta-book">
          {appointmentCopy.linkLabel}
        </Arrow>
      </div>
    </section>
  );
}
