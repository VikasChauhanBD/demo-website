import { useEffect, useRef, useState } from "react";
import "./Specialities.css";

const clinicSite = "https://drapurv.com";
const treatments = [
  { icon: "knee", title: "Robotic Total Knee Replacement", description: "Robot-assisted knee surgery", path: "/robotic-total-knee-replacement" },
  { icon: "revision", title: "Complex and Revision Joint Replacements", description: "Primary and revision joint surgery", path: "/complex-and-revision-joint-replacements" },
  { icon: "acl", title: "Arthroscopic ACL Reconstructions", description: "Arthroscopic knee ligament surgery", path: "/arthroscopic-acl-reconstructions" },
  { icon: "shoulder", title: "Shoulder and Rotator Cuff Surgeries", description: "Care for shoulder and tendon injuries", path: "/shoulder-cuff-surgeries" },
  { icon: "trauma", title: "Complex Trauma and Pelvic–Acetabular Surgeries", description: "Care for complex fractures and pelvic injuries", path: "/complex-trauma-pelvic-acetabular-surgeries" },
  { icon: "spine", title: "Limb Deformity Corrections and Spine Surgeries", description: "Orthopedic care for limb and spinal conditions", path: "/limb-deformity-corrections-spine-surgeries" },
];

export default function Specialities() {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;

    function updateEdges() {
      setEdges({
        start: track.scrollLeft <= 1,
        end: track.scrollWidth - track.clientWidth - track.scrollLeft <= 1,
      });
    }

    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    track.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();

    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function move(direction) {
    const track = trackRef.current;
    const [first, second] = track.children;
    const step = second.offsetLeft - first.offsetLeft;
    track.scrollBy({ left: direction * step });
  }

  return (
    <section className="about-specialities" id="specialities" aria-labelledby="specialities-title">
      <div className="portfolio-shell">
        <header className="about-specialities-heading">
          <div>
            <p className="portfolio-label">Specialisations</p>
            <h2 id="specialities-title">
              From Bones to Joints
              <span>Complete Orthopedic Solutions</span>
            </h2>
          </div>
          <p className="about-specialities-intro">
            From fracture care to robotic joint replacement, Dr. Apurv Mehra combines surgical
            experience with advanced technology to plan care around each patient’s needs.
          </p>
        </header>

        <div className="about-specialities-carousel">
          <button type="button" aria-label="Previous specialisation" aria-controls="specialities-track" disabled={edges.start} onClick={() => move(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <ol className="about-specialities-track" id="specialities-track" data-scroll-track role="list" ref={trackRef}>
            {treatments.map(({ icon, title, description, path }, index) => (
              <li key={icon}>
                <a className="about-treatment" href={clinicSite + path}>
                  <img src={`/images/about/specialities/${icon}.png`} alt="" loading="lazy" />
                  <span className="about-treatment-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </a>
              </li>
            ))}
          </ol>
          <button type="button" aria-label="Next specialisation" aria-controls="specialities-track" disabled={edges.end} onClick={() => move(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="about-specialities-actions">
          <a className="portfolio-button" href={`${clinicSite}/#vidya-jeevan-clinic`}>Visit Clinic</a>
        </div>
      </div>
    </section>
  );
}
