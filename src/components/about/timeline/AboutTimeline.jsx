import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Eyebrow, FadeUp, MaskLines, Section } from "../shared/AboutSection";
import "./AboutTimeline.css";

const MILESTONES = [
  {
    y: "[Year]",
    t: "The medical student",
    d: "[Where it began — college, first influences, the moment orthopaedics became the calling.]",
  },
  {
    y: "[Year]",
    t: "Becoming a surgeon",
    d: "[Postgraduate training in orthopaedics — institutions and mentors to be confirmed.]",
  },
  {
    y: "[Year]",
    t: "The first classroom",
    d: "[How teaching started — and how the humour, energy and discipline found an audience.]",
  },
  {
    y: "[Year]",
    t: "Robotic joint replacement",
    d: "[Adopting robotic-assisted knee and hip replacement — details to be supplied.]",
  },
  {
    y: "[Year]",
    t: "Founder",
    d: "[Vidya Jeevan Clinic, ODD, the Experience Centre and the education platforms.]",
  },
  {
    y: "Now",
    t: "Surgeon. Educator. Entrepreneur. Mentor.",
    d: "[Present-day chapter — to be written with Dr. Apurv Mehra.]",
  },
];

export function AboutTimeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  return (
    <Section tone="dark" testid="about-timeline">
      <Eyebrow>The journey / Milestones</Eyebrow>
      <MaskLines
        className="display about-timeline-heading"
        lines={[
          "From student",
          <span key="t" className="about-timeline-heading-muted">
            to surgeon,
          </span>,
          "teacher, founder.",
        ]}
      />
      <div ref={ref} className="about-timeline-track">
        <div className="about-timeline-rule" />
        <motion.div
          style={{ scaleY }}
          className="axis-grad-v about-timeline-progress"
        />
        {MILESTONES.map((m, i) => (
          <FadeUp
            key={m.t}
            className="about-timeline-item"
          >
            <span className="about-timeline-marker" />
            <p className="display text-outline-white about-timeline-year">
              {m.y}
            </p>
            <div className="about-timeline-copy">
              <p className="label about-timeline-chapter">Chapter 0{i + 1}</p>
              <p className="about-timeline-title">
                {m.t}
              </p>
              <p className="about-timeline-description">{m.d}</p>
            </div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
