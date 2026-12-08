import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { VENTURES } from "../../../data/projects";
import "./HighlightsSection.css";

const AUTOPLAY_DELAY = 1000;

const CATEGORIES = {
  student: "Students’ Feedback",
  patient: "Patients’ Testimonials",
};

const CATEGORY_IMAGES = {
  student: VENTURES.find(({ slug }) => slug === "experience")?.image,
  patient: VENTURES.find(({ slug }) => slug === "clinic")?.image,
};

const DEMO_CARDS = [
  {
    id: "demo-mentorship-1",
    category: "student",
    demoTitle: "Learning and mentorship",
  },
  {
    id: "demo-mentorship-2",
    category: "student",
    demoTitle: "Learning and mentorship",
  },
  {
    id: "demo-mentorship-3",
    category: "student",
    demoTitle: "Learning and mentorship",
  },
  {
    id: "demo-mentorship-4",
    category: "student",
    demoTitle: "Learning and mentorship",
  },
  {
    id: "demo-consultation-1",
    category: "patient",
    demoTitle: "The consultation experience",
  },
  {
    id: "demo-consultation-2",
    category: "patient",
    demoTitle: "The consultation experience",
  },
  {
    id: "demo-consultation-3",
    category: "patient",
    demoTitle: "The consultation experience",
  },
  {
    id: "demo-consultation-4",
    category: "patient",
    demoTitle: "The consultation experience",
  },
  {
    id: "demo-classroom",
    category: "student",
    demoTitle: "Life in the classroom",
    demoImage: VENTURES.find(({ slug }) => slug === "odd")?.image,
  },
];

function slideOffset(track, index) {
  return track.children[index].offsetLeft - track.firstElementChild.offsetLeft;
}

function coverImage(entry) {
  return entry.media?.find(({ type }) => type === "image");
}

function FeedbackMedia({ media }) {
  if (media.type === "image") {
    return (
      <img
        className="highlights-media"
        src={media.src}
        alt={media.alt ?? ""}
        loading="lazy"
      />
    );
  }

  return (
    <video
      className="highlights-media"
      src={media.src}
      controls
      playsInline
      preload="metadata"
    >
      {media.captions && (
        <track
          kind="captions"
          src={media.captions}
          srcLang="en"
          label="English"
          default
        />
      )}
    </video>
  );
}

function FeedbackSlider({ entries }) {
  const trackRef = useRef(null);
  const attachmentsRef = useRef(null);
  const firstSlide = entries.length > 2 ? 1 : 0;
  const [active, setActive] = useState(firstSlide);
  const [hovered, setHovered] = useState(false);
  const [touching, setTouching] = useState(false);

  useLayoutEffect(() => {
    trackRef.current.scrollLeft = slideOffset(trackRef.current, firstSlide);
  }, [firstSlide]);

  useEffect(() => {
    if (hovered || touching || entries.length < 2) return;

    const timer = window.setInterval(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const videos = attachmentsRef.current?.querySelectorAll("video") ?? [];
      if (Array.from(videos).some((video) => !video.paused && !video.ended)) return;

      const track = trackRef.current;
      const next = (active + 1) % entries.length;
      track.scrollTo({
        left: slideOffset(track, next),
        behavior: next === 0 ? "auto" : "smooth",
      });
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [active, entries.length, hovered, touching]);

  const updateActiveSlide = ({ currentTarget: track }) => {
    if (entries.length < 2) return;
    const stride = slideOffset(track, 1);
    const closest = Math.round(track.scrollLeft / stride);
    setActive(Math.max(0, Math.min(closest, entries.length - 1)));
  };

  const selected = entries[active];
  const attachments = selected.media?.filter(
    (file) => file !== coverImage(selected),
  );

  return (
    <>
      <ul
        className="highlights-track"
        ref={trackRef}
        onScroll={updateActiveSlide}
        onPointerEnter={(event) => setHovered(event.pointerType === "mouse")}
        onPointerLeave={() => setHovered(false)}
        onPointerDown={(event) => {
          if (event.pointerType === "touch") setTouching(true);
        }}
        onPointerUp={() => setTouching(false)}
        onPointerCancel={() => setTouching(false)}
      >
        {entries.map((entry, index) => {
          const { id, category, quote, name, demoTitle, demoImage } = entry;
          const cover = coverImage(entry);
          const image = cover?.src ?? demoImage ?? CATEGORY_IMAGES[category];
          return (
            <li
              className="highlights-slide"
              key={id}
              data-active={index === active}
            >
              <article className="highlights-card">
                {image && (
                  <img
                    className="highlights-cover"
                    src={image}
                    alt={cover?.alt ?? ""}
                    loading="lazy"
                  />
                )}
                <div className="highlights-card-content">
                  <p className="label highlights-category">
                    {CATEGORIES[category]}
                    {demoTitle && " · Demo"}
                  </p>
                  {demoTitle && (
                    <h3 className="highlights-quote">{demoTitle}</h3>
                  )}
                  {quote && (
                    <blockquote className="highlights-quote">
                      “{quote}”
                    </blockquote>
                  )}
                  {name && <p className="highlights-name">{name}</p>}
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      {attachments?.length > 0 && (
        <div className="highlights-attachments" key={selected.id} ref={attachmentsRef}>
          {attachments.map((file) => (
            <FeedbackMedia key={file.src} media={file} />
          ))}
        </div>
      )}
    </>
  );
}

export function Highlights() {
  return (
    <section
      className="highlights-section"
      aria-labelledby="highlights-heading"
    >
      <header className="highlights-header">
        <h2 id="highlights-heading" className="highlights-heading">
          Students’ Feedback &amp; Patients’ Testimonials
        </h2>
      </header>

      <FeedbackSlider entries={DEMO_CARDS} />

      <Link to="/contact" className="label highlights-more">
        Share your feedback
      </Link>
    </section>
  );
}
