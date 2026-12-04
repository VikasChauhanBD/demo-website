import { useRef, useState } from "react";
import { Helmet } from "react-helmet";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import AppointmentSection from "./appointments/AppointmentSection";
import ClinicAbout from "./about/ClinicAbout";
import PatientStories from "./patientStories/PatientStories";
import TreatmentDirectory from "./treatments/TreatmentDirectory";
import "./ClinicSection.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ClinicSection() {
  const scope = useRef(null);
  const [treatment, setTreatment] = useState("");

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const select = gsap.utils.selector(scope);
      select("[data-vj-rise]").forEach((element) => {
        gsap.from(element, {
          y: 16, duration: 0.65, ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });
      select("[data-vj-mask] .vj-photo").forEach((element) => {
        gsap.from(element, {
          clipPath: "inset(0 0 0 100%)", duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });
    });
    return () => media.revert();
  }, { scope });

  return (
    <div className="vidya-clinic" ref={scope}>
      <Helmet>
        <title>Vidya Jeevan Orthopaedics Clinic | Dr. Apurv Mehra</title>
        <meta name="description" content="Orthopaedic consultations, joint replacement expertise and appointments at Vidya Jeevan Clinic in Vigyan Vihar, Delhi." />
      </Helmet>

      <ClinicAbout />
      <TreatmentDirectory onConsult={setTreatment} />
      <AppointmentSection treatment={treatment} setTreatment={setTreatment} />
      <PatientStories />
    </div>
  );
}
