import AboutHero from "../components/about/AboutHero";
import JourneySection from "../components/about/journey/JourneySection";
import Specialities from "../components/about/specialities/Specialities";

export default function AboutPage() {
  return (
    <div className="about-page" id="about">
      <title>From a Student to a Legend | Dr. Apurv Mehra</title>
      <AboutHero />
      <JourneySection>
        <Specialities />
      </JourneySection>
    </div>
  );
}
