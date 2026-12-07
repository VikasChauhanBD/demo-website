import { Hero } from "../components/home/heroSection/HeroSection";
import { Meet } from "../components/home/meet/MeetSection";
import { Ventures } from "../components/home/projects/ProjectOverviewSection";
import { Quote } from "../components/home/quote/QuoteSection";
import { Doctor } from "../components/home/profession/ProfessionSection";

const WORDS = ["Surgeon", "Educator", "Entrepreneur", "Mentor", "Author", "Speaker"];

const Marquee = ({ tone = "dark" }) => {
  const row = (k) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
      {WORDS.map((w, i) => (
        <span key={w} className="flex items-center">
          <span className={`display px-8 text-[15vw] sm:text-[9vw] lg:text-[7.5vw] ${i % 2 ? "text-outline-white" : ""}`}>{w}</span>
          <span className="block h-3 w-3 bg-[#00B4F0] sm:h-5 sm:w-5" />
        </span>
      ))}
    </div>
  );
  return (
    <section data-testid="editorial-marquee" className={`overflow-hidden border-y border-white/10 py-8 sm:py-12 ${tone === "dark" ? "bg-[#05080B] text-white" : "bg-white text-[#05080B]"}`}>
      <div className="marquee-track flex">{[0, 1].map(row)}</div>
    </section>
  );
};

export default function Home() {
  return (
    <div data-testid="home-page">
      <Hero />
      <Quote />
      <Marquee />
      <Meet />
      <Doctor />
      <Ventures />
    </div>
  );
}
