import { Eyebrow, Placeholder, Section } from "../../shared/WorkSections";
import "./PhotoGallerySection.css";

export function PhotoGallerySection() {
  return (
    <Section tone="dark" testid="experience-photos">
      <Eyebrow>Photographs & experiences</Eyebrow>
      <div className="experience-centre-photo-gallery grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          "Workshop",
          "Library corner",
          "Group discussion",
          "Celebration",
          "Mentoring circle",
          "Evening session",
        ].map((l, i) => (
          <Placeholder
            key={l}
            fig={`E${i + 4}`}
            label={l}
            ratio={i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"}
            className={i === 0 ? "col-span-2 row-span-2 lg:aspect-auto" : ""}
          />
        ))}
      </div>
    </Section>
  );
}
