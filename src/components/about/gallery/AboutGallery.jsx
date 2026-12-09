import { VENTURES } from "../../../data/projects";
import { Section } from "../shared/AboutSection";
import "./AboutGallery.css";

const GALLERY_MEDIA = [
  {
    id: "students",
    image: VENTURES.find(({ slug }) => slug === "odd").image,
    alt: "ODD educational initiative",
  },
  {
    id: "patient",
    image: VENTURES.find(({ slug }) => slug === "clinic").image,
    alt: "Vidya Jeevan Clinic",
    video: null,
  },
  {
    id: "mentors",
    image: "https://cdn.dribbble.com/userupload/49867515/file/1d0a0570a10c4e9b5921de0cca0c793e.jpg",
    alt: "Dr. Apurv Mehra",
  },
  {
    id: "stage",
    image: VENTURES.find(({ slug }) => slug === "experience").image,
    alt: "Vidya Jeevan Experience Centre",
    video: null,
  },
];

export function AboutGallery() {
  return (
    <Section tone="light" testid="about-gallery">
      <div className="about-gallery__window" aria-label="Gallery photos and videos">
        <div className="about-gallery__track">
          {[false, true].map((duplicate) => (
            <div
              className="about-gallery__group"
              key={String(duplicate)}
              aria-hidden={duplicate || undefined}
            >
              {GALLERY_MEDIA.map(({ id, image, alt, video }) => (
                <div className="about-gallery__tile" key={id}>
                  {video && !duplicate ? (
                    <video src={video} poster={image} controls playsInline preload="none" aria-label={alt} />
                  ) : (
                    <img src={image} alt={duplicate ? "" : alt} loading="lazy" decoding="async" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
