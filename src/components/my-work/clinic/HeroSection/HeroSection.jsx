import { useState } from "react";
import { PageHero } from "../../shared/WorkSections.jsx";
import "./HeroSection.css";

const heroCopy = {
  breadcrumb: "My Work / Vidya Jeevan Clinic",
  index: "W01",
  headingLines: ["Vidya", "Jeevan"],
  highlightedLine: "Clinic.",
  intro:
    "His orthopaedic healthcare initiative — where accurate diagnosis, transparent advice and genuine listening come before any procedure.",
  imageSrc:
    "https://cdn.dribbble.com/userupload/49907175/file/437636cd101decc94dad979ef9efafc6.webp",
  imageAlt: "",
  imageFallbackLabel: "Clinic — reception / consultation room",
};

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);
  const title = [...heroCopy.headingLines];
  if (heroCopy.highlightedLine) {
    title.push(
      <span key="highlight" className="clinic-hero-accent">
        {heroCopy.highlightedLine}
      </span>,
    );
  }

  return (
    <PageHero
      className="clinic-hero"
      crumb={heroCopy.breadcrumb}
      index={heroCopy.index}
      title={title}
      fig="C1"
      figLabel={heroCopy.imageFallbackLabel}
      media={
        heroCopy.imageSrc && !imageFailed ? (
          <img
            className="clinic-hero-image"
            src={heroCopy.imageSrc}
            alt={heroCopy.imageAlt}
            onError={() => setImageFailed(true)}
          />
        ) : undefined
      }
      intro={heroCopy.intro}
    />
  );
}
