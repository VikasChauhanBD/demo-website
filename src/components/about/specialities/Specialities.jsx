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
      const start = track.scrollLeft <= 1;
      const end = track.scrollWidth - track.clientWidth - track.scrollLeft <= 1;
      setEdges((previous) =>
        previous.start === start && previous.end === end ? previous : { start, end },
      );
    }

    const resizeObserver = new ResizeObserver(updateEdges);
    resizeObserver.observe(track);
    track.addEventListener("scroll", updateEdges, { passive: true });
    updateEdges();

    return () => {
      resizeObserver.disconnect();
      track.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function move(direction) {
    const track = trackRef.current;
    const [first, second] = track.children;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    track.scrollBy({ left: direction * step });
  }

  return (
    <section className="about-specialities" id="specialities" aria-labelledby="specialities-title">
      <div className="portfolio-shell">
        <header className="about-specialities-heading portfolio-reveal">
          <h2 id="specialities-title">From Bones to Joints – Complete Orthopedic Solutions</h2>
          <p>From fracture care to robotic joint replacement, Dr. Apurv Mehra combines surgical experience with advanced technology to plan care around each patient’s needs.</p>
        </header>

        <div className="about-specialities-carousel-controls">
          <button type="button" aria-label="Previous specialty" aria-controls="specialities-track" disabled={edges.start} onClick={() => move(-1)}>
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" aria-label="Next specialty" aria-controls="specialities-track" disabled={edges.end} onClick={() => move(1)}>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <ul className="about-specialities-track" id="specialities-track" ref={trackRef}>
          {treatments.map(({ icon, title, description, path }) => (
            <li key={icon}>
              <article className="about-treatment">
                <div className="about-treatment-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <a className="about-treatment-link" href={clinicSite + path} aria-label={`Explore ${title}`}>
                  <span aria-hidden="true">→</span>
                </a>
                <img
                  src={`/images/about/specialities/${icon}.png`}
                  alt=""
                  width="104"
                  height="104"
                  loading="lazy"
                />
              </article>
            </li>
          ))}
        </ul>

        <div className="about-specialities-actions">
          <a className="portfolio-button" href={`${clinicSite}/#vidya-jeevan-clinic`}>Visit Clinic</a>
        </div>
      </div>
    </section>
  );
}
