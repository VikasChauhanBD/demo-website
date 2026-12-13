import { Voices } from "../../shared/WorkSections";
import "./PatientTestimonialsSection.css";

const testimonialCopy = {
  heading: "Patient testimonials",
  entries: [
    {
      quote: "[Real patient testimonial 01 — to be supplied and approved.]",
      attribution: "[Name], [Patient, City]",
    },
    {
      quote: "[Real patient testimonial 02 — to be supplied and approved.]",
      attribution: "[Name], [Patient, City]",
    },
    {
      quote: "[Real patient testimonial 03 — to be supplied and approved.]",
      attribution: "[Name], [Patient, City]",
    },
  ],
};

export function PatientTestimonialsSection() {
  return (
    <Voices
      className="clinic-testimonials"
      label={testimonialCopy.heading}
      testimonials={testimonialCopy.entries}
      testid="clinic-voices"
    />
  );
}
