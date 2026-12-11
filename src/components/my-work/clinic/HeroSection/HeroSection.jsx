import { PageHero } from "../../shared/WorkSections.jsx";
import "./HeroSection.css";

export function HeroSection() {
  return (
    <PageHero
      crumb="My Work / Vidya Jeevan Clinic"
      index="W01"
      title={[
        "Vidya",
        "Jeevan",
        <span key="c" className="clinic-hero-accent">
          Clinic.
        </span>,
      ]}
      media={
        <img
          className="clinic-hero-image"
          src="https://cdn.dribbble.com/userupload/49907175/file/437636cd101decc94dad979ef9efafc6.webp"
          alt=""
        />
      }
      intro="His orthopaedic healthcare initiative — where accurate diagnosis, transparent advice and genuine listening come before any procedure."
    />
  );
}
