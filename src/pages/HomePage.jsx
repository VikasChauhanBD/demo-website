import HeroSection from "../components/home/heroSection/HeroSection";
import QuoteSection from "../components/home/quote/QuoteSection";
import MeetSection from "../components/home/meet/MeetSection";
import ProfessionSection from "../components/home/profession/ProfessionSection";
import ProjectOverviewSection from "../components/home/projects/ProjectOverviewSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuoteSection />
      <MeetSection />
      <ProfessionSection />
      <ProjectOverviewSection />
    </>
  );
}
