import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journeyChapters, specialtyPrograms } from "./journeyChapters";
import "./JourneySection.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const navigation = [
  ...journeyChapters,
  { id: "journey-continuing-work", label: "Continuing work" },
];

function JourneyPhoto({ photo, showCaption = true }) {
  return (
    <figure className="journey-photo">
      <img src={photo.src} alt={showCaption ? "" : photo.caption} loading="lazy" decoding="async" />
      {showCaption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  );
}

function SpecialtyPrograms() {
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
    <section className="journey-programs" aria-labelledby="journey-programs-title">
      <button type="button" aria-label="Previous programme" aria-controls="journey-programmes-track" disabled={edges.start} onClick={() => move(-1)}>
        <span aria-hidden="true">←</span>
      </button>
      <ul id="journey-programmes-track" data-scroll-track ref={trackRef}>
        {specialtyPrograms.map(([name, detail, website, icon]) => (
          <li key={name}>
            <a href={website}>
              <div className="journey-program-brand">
                {icon && (
                  <div className="journey-program-icon-crop" data-programme={name}>
                    <img
                    className="journey-program-icon"
                    src={icon}
                    alt=""
                    loading="lazy"
                    onError={(event) => { event.currentTarget.hidden = true; }}
                    />
                  </div>
                )}
                <strong>Conceptual {name}</strong>
              </div>
              <span>{detail}</span>
            </a>
          </li>
        ))}
      </ul>
      <button type="button" aria-label="Next programme" aria-controls="journey-programmes-track" disabled={edges.end} onClick={() => move(1)}>
        <span aria-hidden="true">→</span>
      </button>
    </section>
  );
}

function JourneyChapter({ chapter }) {
  const { id, label, title, period, layout, text, photo, gallery, milestones, link, resources, quote, note, details } = chapter;
  return (
    <article className={`journey-chapter journey-chapter--${layout}`} id={id} aria-labelledby={`${id}-title`} data-chapter>
      <header className="journey-chapter-heading" data-reveal>
        {layout === "ecosystem" ? (
          <img className="journey-ecosystem-logo" src="/images/portfolio/econceptual-logo.png" alt="eConceptual" width="224" height="91" loading="lazy" />
        ) : (
          <p className="journey-kicker">{label}</p>
        )}
        <h3 id={`${id}-title`}>{title}</h3>
        {period && <p className="journey-period" data-year>{period}</p>}
      </header>
      {photo && <div className="journey-lead" data-reveal><JourneyPhoto photo={photo} showCaption={layout !== "ecosystem"} /></div>}
      <div className="journey-story" data-reveal>
        <p>{text}</p>
        {note && <p>{note}</p>}
        {quote && <blockquote>“{quote}”</blockquote>}
        {milestones && (
          <dl className="journey-milestones">
            {milestones.map(([year, milestone]) => (
              <div key={milestone}><dt>{year}</dt><dd>{milestone}</dd></div>
            ))}
          </dl>
        )}
        {link && <a className="journey-link" href={link[1]}>{link[0]}</a>}
        {resources?.map(([name, url]) => <a className="journey-link" href={url} key={url}>{name}</a>)}
        {details?.map(([name, description]) => (
          <details key={name}><summary>{name}</summary><p>{description}</p></details>
        ))}
        {layout === "ecosystem" && <h4 id="journey-programs-title">Explore the specialty programmes</h4>}
      </div>
      {gallery && (
        <div className="journey-gallery">
          {gallery.map((item) => <div key={item.src} data-reveal><JourneyPhoto photo={item} /></div>)}
        </div>
      )}
      {layout === "ecosystem" && <SpecialtyPrograms />}
    </article>
  );
}

export default function JourneySection({ children }) {
  const root = useRef(null);
  const progress = useRef(null);
  const [active, setActive] = useState(navigation[0].id);
  const navigate = useNavigate();

  useGSAP(() => {
    const chapters = Array.from(root.current.querySelectorAll("[data-chapter]"));
    ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate(self) {
        progress.current.style.setProperty("--journey-progress", self.progress);
        const readingLine = window.innerHeight * 0.45;
        const current = chapters.findLast((chapter) => chapter.getBoundingClientRect().top <= readingLine);
        const id = self.progress >= 0.999 ? chapters.at(-1).id : current?.id ?? chapters[0].id;
        setActive(id);
      },
    });

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      chapters.forEach((chapter, index) => {
        chapter.querySelectorAll("[data-reveal]").forEach((element, order) => {
          const photo = element.matches(".journey-lead, .journey-gallery > div");
          const clip = photo && index % 3 === 0;
          const gallery = element.matches(".journey-gallery > div");
          gsap.fromTo(element, {
            opacity: 0,
            x: photo ? (index % 2 === 0 ? 24 : -24) : 0,
            y: photo ? 18 : 28,
            ...(clip ? { clipPath: "inset(8% 0 16% 0)" } : {}),
            ...(gallery ? { rotation: order % 2 === 0 ? 1 : -1 } : {}),
          }, {
            opacity: 1,
            x: 0,
            y: 0,
            ...(clip ? { clipPath: "inset(0% 0% 0% 0%)" } : {}),
            ...(gallery ? { rotation: 0, delay: 0.1 } : {}),
            duration: 0.8,
            ease: "power2.out",
            clearProps: "opacity,transform,clipPath",
            scrollTrigger: { trigger: element, start: "top 94%", once: true },
          });
        });
        const year = chapter.querySelector("[data-year]");
        if (year && !chapter.matches(".journey-chapter--collage, .journey-chapter--documentary, .journey-chapter--ecosystem")) {
          gsap.to(year, { y: 22, scrollTrigger: { trigger: chapter, scrub: true } });
        }
      });
    });

    return () => motion.revert();
  }, { scope: root });

  return (
    <section className="life-journey" id="journey" ref={root} aria-labelledby="journey-title">
      <header className="journey-hero">
        <div className="journey-hero-copy">
          <p className="journey-kicker">Dr. Apurv Mehra</p>
          <h2 id="journey-title">From a Student<br />to a <em>Legend</em></h2>
          <p>A journey of dreams, determination, knowledge, purpose and an unwavering commitment to making a difference.</p>
          <Link className="journey-discover" to="#journey-origins">Begin Journey</Link>
        </div>
      </header>

      <div className="journey-reading">
        <div className="journey-navigation" ref={progress}>
          <nav aria-label="Journey chapters">
            {navigation.map(({ id, label }) => (
              <Link key={id} to={`#${id}`} aria-current={id === active ? "location" : undefined}>{label}</Link>
            ))}
          </nav>
          <label className="journey-mobile-nav">
            <span>Chapter</span>
            <select value={active} onChange={(event) => navigate(`#${event.target.value}`)}>
              {navigation.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
          <div className="journey-progress" aria-hidden="true" />
        </div>
        <div className="journey-chapters">
          {journeyChapters.map((chapter) => <JourneyChapter chapter={chapter} key={chapter.id} />)}
        </div>
      </div>

      {children}

      <article className="journey-closing" id="journey-continuing-work" data-chapter>
        <img src="/images/hero/dr-apurv-mehra.png" alt="" width="600" height="600" loading="lazy" />
        <div>
          <p className="journey-kicker">Dr. Apurv Mehra</p>
          <h2>The Journey Continues...</h2>
          <p>Every milestone is a beginning. Every achievement is a responsibility. Every life touched becomes a part of the journey.</p>
          <Link className="journey-link" to="#journey">Back to the beginning</Link>
        </div>
      </article>
    </section>
  );
}
