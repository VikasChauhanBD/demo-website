import { Placeholder, Section } from "../shared/AboutSection";
import "./AboutGallery.css";

const PHOTOS = [
  ["A4", "Family / personal moment"],
  ["A5", "Teaching — students laughing"],
  ["A6", "Speaking on stage"],
];

export function AboutGallery() {
  return (
    <Section tone="light">
      <div className="about-gallery-grid">
        {PHOTOS.map(([figure, caption]) => (
          <Placeholder key={figure} fig={figure} label={caption} tone="light" />
        ))}
      </div>
    </Section>
  );
}
