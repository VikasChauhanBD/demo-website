import { useEffect, useId, useRef, useState } from "react";
import { patientStoryGroups } from "./patientStoryData";
import "./PatientStories.css";

const patientStoriesUrl = "https://drapurv.com/#:~:text=What%20patients%20say%20about%20Vidya%20Jeevan%20Ortho%20Clinic";

function StoryCarousel({ language, lang, stories }) {
  const id = useId();
  const track = useRef(null);
  const advance = useRef(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setMotion(preference.matches);
    update();
    preference.addEventListener("change", update);

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(track.current);
    return () => {
      preference.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  function move(direction) {
    const next = (active + direction + stories.length) % stories.length;
    const strip = track.current;
    const slide = strip.children[next];
    const wraps = Math.abs(next - active) > 1;
    strip.scrollTo({
      left: slide.offsetLeft,
      behavior: motion && !wraps ? "smooth" : "instant",
    });
  }

  useEffect(() => {
    advance.current = () => move(1);
  });

  useEffect(() => {
    if (!motion || hovered || focused || !visible) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) advance.current?.();
    }, 5000);
    return () => window.clearInterval(timer);
  }, [motion, hovered, focused, visible]);

  function updateActive() {
    const strip = track.current;
    let nearest = 0;
    let distance = Infinity;
    Array.from(strip.children).forEach((slide, index) => {
      const nextDistance = Math.abs(slide.offsetLeft - strip.scrollLeft);
      if (nextDistance < distance) {
        nearest = index;
        distance = nextDistance;
      }
    });
    setActive(nearest);
  }

  return (
    <div className="vj-testimonial-carousel" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}>
      <div className="vj-testimonial-heading">
        <h3 id={`${id}-heading`}>Patient stories in {language}</h3>
      </div>
      <div className="vj-testimonial-row">
        <button className="vj-testimonial-arrow" type="button" aria-controls={id} aria-label={`Previous ${language} testimonial`} onClick={() => move(-1)}>‹</button>
        <div className="vj-testimonial-viewport">
          <ul ref={track} id={id} className="vj-testimonial-track" aria-labelledby={`${id}-heading`} tabIndex={0}
            onScroll={updateActive}
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              event.preventDefault();
              move(event.key === "ArrowRight" ? 1 : -1);
            }}>
            {stories.map(({ src, name }, index) => (
              <li key={src} data-current={active === index}>
                <img src={src} alt={`Testimonial from ${name}`} lang={lang} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </div>
        <button className="vj-testimonial-arrow" type="button" aria-controls={id} aria-label={`Next ${language} testimonial`} onClick={() => move(1)}>›</button>
      </div>
    </div>
  );
}

export default function PatientStories() {
  return (
    <section className="vj-section vj-stories" id="clinic-testimonials" aria-labelledby="vj-stories-title">
      <div className="portfolio-shell">
        <h2 className="portfolio-title" id="vj-stories-title">Testimonials</h2>
        {patientStoryGroups.map((group) => <StoryCarousel key={group.lang} {...group} />)}
        <a className="portfolio-button" href={patientStoriesUrl}>Read more patient experiences</a>
      </div>
    </section>
  );
}
