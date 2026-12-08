import { useEffect, useRef } from "react";
import { Hero } from "../components/home/heroSection/HeroSection";
import { Meet } from "../components/home/meet/MeetSection";
import { Ventures } from "../components/home/projects/ProjectOverviewSection";
import { Quote } from "../components/home/quote/QuoteSection";
import { Doctor } from "../components/home/profession/ProfessionSection";
import { Marquee } from "../components/home/marquee/MarqueeSection";
import { Highlights } from "../components/home/highlights/HighlightsSection";

export default function Home() {
  const pageRef = useRef(null);

  useEffect(() => {
    if (!window.IntersectionObserver) return;

    const targets = pageRef.current.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < 0.15) continue;
        target.dataset.reveal = "visible";
        observer.unobserve(target);
      }
    }, { threshold: 0.15 });

    for (const target of targets) {
      target.dataset.reveal = "pending";
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
      for (const target of targets) target.dataset.reveal = "";
    };
  }, []);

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
