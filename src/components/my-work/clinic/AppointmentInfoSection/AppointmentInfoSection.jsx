import { Eyebrow, FadeUp, Section } from "../../shared/WorkSections";
import "./AppointmentInfoSection.css";

const STEPS = [
  [
    "Reach out",
    "Use the enquiry form or call the clinic to request a consultation.",
  ],
  [
    "Consult",
    "A first conversation focused on listening — history, imaging, expectations.",
  ],
  [
    "Decide together",
    "Transparent options, including when surgery is not the answer.",
  ],
];

export function AppointmentInfoSection() {
  return (
    <Section tone="light" testid="clinic-appointment-info">
      <Eyebrow n="04" tone="light">
        Appointment information
      </Eyebrow>
      <div className="mt-14 grid gap-px bg-[#05080B]/15 md:grid-cols-3">
        {STEPS.map(([t, d], i) => (
          <FadeUp key={t} delay={i * 0.08} className="bg-white p-8 lg:p-10">
            <p className="display text-7xl clinic-appointment-info-accent">
              0{i + 1}
            </p>
            <p className="mt-8 text-2xl font-medium tracking-tight">{t}</p>
            <p className="mt-3 text-[#05080B]/70">{d}</p>
          </FadeUp>
        ))}
      </div>
      <div className="mt-12 grid gap-6 text-[15px] text-[#05080B]/80 sm:grid-cols-3">
        <p>
          <span className="label block text-[#05080B]/60">Address</span>[Clinic
          address]
        </p>
        <p>
          <span className="label block text-[#05080B]/60">Timings</span>
          [Mon–Sat, 00:00–00:00]
        </p>
        <p>
          <span className="label block text-[#05080B]/60">Phone</span>[+91 00000
          00000]
        </p>
      </div>
    </Section>
  );
}
