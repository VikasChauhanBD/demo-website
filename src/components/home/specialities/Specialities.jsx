import { useRef, useState, useEffect, useCallback } from "react";
import "./Specialities.css";

const specialitiesData = [
  {
    image:
      "https://cdn.dribbble.com/userupload/44901423/file/6ea6e354fcfdddf0ac33778ef41b3f38.png",
    topic: "Robotic Total Knee Replacement",
    url: "/robotic-total-knee-replacement",
  },
  {
    image:
      "https://cdn.dribbble.com/userupload/44901425/file/6672e4ce71f578104490a74d4073d74b.png",
    topic: "Complex and Revision Joint Replacements",
    url: "/complex-and-revision-joint-replacements",
  },
  {
    image:
      "https://cdn.dribbble.com/userupload/44901428/file/816383c7bfd9b86f7341e39525e10708.png",
    topic: "Arthroscopic ACL Reconstructions",
    url: "/arthroscopic-acl-reconstructions",
  },
  {
    image:
      "https://cdn.dribbble.com/userupload/44901427/file/24228b581b6eb5677a19e09e1b7739cb.png",
    topic: "Shoulder/Rotator Cuff Surgeries",
    url: "/shoulder-cuff-surgeries",
  },
  {
    image:
      "https://cdn.dribbble.com/userupload/44901424/file/5c00fb2c84df6f2b22baf70ae861e3de.png",
    topic: "Complex Trauma & Pelvic - Acetabular Surgeries",
    url: "/complex-trauma-pelvic-acetabular-surgeries",
  },
  {
    image:
      "https://cdn.dribbble.com/userupload/44901426/file/1b7ee0d0ea7c7e0ef1b70d94a17d103e.png",
    topic: "Limb Deformity Corrections & Spine Surgeries",
    url: "/limb-deformity-corrections-spine-surgeries",
  },
];

const cardColors = [
  "#F0D868",
  "#A5DAC4",
  "#E7C1D5",
  "#92BBF8",
  "#CDBFF2",
  "#F7C3A0",
];

const ArrowRight = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="4" y1="12" x2="20" y2="12" />
    <polyline points="14 6 20 12 14 18" />
  </svg>
);

const ArrowLeft = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="20" y1="12" x2="4" y2="12" />
    <polyline points="10 6 4 12 10 18" />
  </svg>
);

const Specialities = () => {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < maxScroll - 4);

    const firstCard = track.querySelector(".specialities-card");
    if (firstCard) {
      const step = firstCard.offsetWidth + 20;
      setActiveIndex(Math.round(track.scrollLeft / step));
    }
  }, []);

  useEffect(() => {
    updateState();
    const track = trackRef.current;
    if (!track) return undefined;

    track.addEventListener("scroll", updateState, { passive: true });
    window.addEventListener("resize", updateState);

    return () => {
      track.removeEventListener("scroll", updateState);
      window.removeEventListener("resize", updateState);
    };
  }, [updateState]);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector(".specialities-card");
    const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const scrollToIndex = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector(".specialities-card");
    const step = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth;
    track.scrollTo({ left: index * step, behavior: "smooth" });
  };

  return (
    <section className="specialities-section" aria-label="Specialities">
      <div className="specialities-container">
        <div className="specialities-header">
          <h2 className="specialities-heading">Our Specialities</h2>

          <div className="specialities-nav">
            <button
              type="button"
              className="specialities-nav-btn"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous specialities"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              className="specialities-nav-btn"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next specialities"
            >
              <ArrowRight />
            </button>
          </div>
        </div>

        <div className="specialities-track" ref={trackRef}>
          {specialitiesData.map((item, index) => (
            <a
              key={item.url}
              href={item.url}
              className="specialities-card"
              style={{ backgroundColor: cardColors[index % cardColors.length] }}
            >
              <h3 className="specialities-card-title">{item.topic}</h3>
              <img
                className="specialities-card-image"
                src={item.image}
                alt=""
                loading="lazy"
              />
              <span className="specialities-card-arrow">
                <ArrowRight />
              </span>
            </a>
          ))}
        </div>

        <div className="specialities-dots">
          {specialitiesData.map((item, index) => (
            <button
              key={item.url}
              type="button"
              className={
                index === activeIndex
                  ? "specialities-dot specialities-dot-active"
                  : "specialities-dot"
              }
              onClick={() => scrollToIndex(index)}
              aria-label={`Go to ${item.topic}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialities;
