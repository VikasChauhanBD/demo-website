import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Eyebrow, RevealHeading, Section } from "../shared/AboutSection";
import "./AboutTimeline.css";

const MILESTONES = [
  {
    year: "[Year]",
    title: "The medical student",
    description:
      "[Where it began — college, first influences, the moment orthopaedics became the calling.]",
  },
  {
    year: "[Year]",
    title: "Becoming a surgeon",
    description:
      "[Postgraduate training in orthopaedics — institutions and mentors to be confirmed.]",
  },
  {
    year: "[Year]",
    title: "The first classroom",
    description:
      "[How teaching started — and how the humour, energy and discipline found an audience.]",
  },
  {
    year: "[Year]",
    title: "Robotic joint replacement",
    description:
      "[Adopting robotic-assisted knee and hip replacement — details to be supplied.]",
  },
  {
    year: "[Year]",
    title: "Founder",
    description:
      "[Vidya Jeevan Clinic, ODD, the Experience Centre and the education platforms.]",
  },
  {
    year: "Now",
    title: "Surgeon. Educator. Entrepreneur. Mentor.",
    description: "[Present-day chapter — to be written with Dr. Apurv Mehra.]",
  },
];

export function AboutTimeline() {
  const trackRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <Section tone="dark" testid="about-timeline">
      <Eyebrow>The Making of a Journey</Eyebrow>
      <RevealHeading
        className="display about-timeline__heading"
        lines={[
          "From student",
          <span key="to-surgeon" className="about-timeline__heading-accent">
            to surgeon,
          </span>,
          "teacher, founder.",
        ]}
      />
      <div ref={trackRef} className="about-timeline__track">
        <div className="about-timeline__axis-line" />
        <motion.div
          className="axis-grad-v about-timeline__axis-progress"
          style={{ scaleY: reducedMotion ? 1 : progress }}
          aria-hidden="true"
        />
        {MILESTONES.map(({ year, title, description }, index) => (
          <div
            key={title}
            className="about-timeline__milestone about-fade-up"
            data-reveal
          >
            <span className="about-timeline__marker" />
            <p className="display text-outline-white about-timeline__year">
              {year}
            </p>
            <div className="about-timeline__content">
              <p className="label about-timeline__chapter-label">
                Chapter 0{index + 1}
              </p>
              <p className="about-timeline__milestone-title">{title}</p>
              <p className="about-timeline__description">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
