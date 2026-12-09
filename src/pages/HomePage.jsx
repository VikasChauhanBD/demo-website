import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import { Hero } from "../components/home/heroSection/HeroSection";
import { Meet } from "../components/home/meet/MeetSection";
import { Ventures } from "../components/home/projects/ProjectOverviewSection";
import { Quote } from "../components/home/quote/QuoteSection";
import { Doctor } from "../components/home/profession/ProfessionSection";
import { Marquee } from "../components/home/marquee/MarqueeSection";
import { Highlights } from "../components/home/highlights/HighlightsSection";

export default function Home() {
  const pageRef = useRevealOnScroll();

  return (
    <div ref={pageRef} data-testid="home-page">
      <Hero />
      <Quote />
      <Marquee />
      <Meet />
      <Doctor />
      <Ventures />
      <Highlights />
    </div>
  );
}
