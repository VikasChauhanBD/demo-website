import { Arrow, MaskLines } from "../../shared/WorkSections";
import "./AppointmentCtaSection.css";

export function AppointmentCtaSection() {
  return (
    <section
      className="clinic-appointment-cta"
      data-testid="clinic-appointment-cta"
    >
      <div className="mx-auto flex max-w-[1600px] flex-col gap-10 px-5 py-24 sm:px-10 lg:flex-row lg:items-end lg:justify-between">
        <MaskLines
          className="display text-[13vw] lg:text-[7vw]"
          lines={["Book a", "consultation."]}
        />
        <Arrow to="/contact" tone="light" testid="clinic-cta-book">
          Request an appointment
        </Arrow>
      </div>
    </section>
  );
}
