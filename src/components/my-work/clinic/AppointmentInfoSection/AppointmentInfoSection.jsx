import { Eyebrow, FadeUp, Section } from "../../shared/WorkSections";
import "./AppointmentInfoSection.css";

const appointmentInfo = {
  heading: "Appointment information",
  steps: [
    {
      title: "Reach out",
      description:
        "Use the enquiry form or call the clinic to request a consultation.",
    },
    {
      title: "Consult",
      description:
        "A first conversation focused on listening — history, imaging, expectations.",
    },
    {
      title: "Decide together",
      description:
        "Transparent options, including when surgery is not the answer.",
    },
  ],
  details: [
    { label: "Address", value: "[Clinic address]" },
    { label: "Timings", value: "[Mon–Sat, 00:00–00:00]" },
    { label: "Phone", value: "[+91 00000 00000]" },
  ],
};

export function AppointmentInfoSection() {
  return (
    <Section
      tone="light"
      className="clinic-appointment-info"
      testid="clinic-appointment-info"
    >
      <Eyebrow tone="light">{appointmentInfo.heading}</Eyebrow>

      <div className="clinic-appointment-info-steps">
        {appointmentInfo.steps.map(({ title, description }, index) => (
          <FadeUp
            key={title}
            delay={index * 0.08}
            className="clinic-appointment-info-step"
          >
            <p className="display clinic-appointment-info-number">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="clinic-appointment-info-title">{title}</p>
            <p className="clinic-appointment-info-description">{description}</p>
          </FadeUp>
        ))}
      </div>

      <dl className="clinic-appointment-info-details">
        {appointmentInfo.details.map(({ label, value }) => (
          <div key={label}>
            <dt className="label">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
