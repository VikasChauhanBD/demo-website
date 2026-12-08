import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { FadeUp, MaskLines, Placeholder } from "../shared/AboutSection";
import "./AboutHero.css";

export function AboutHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  return (
    <section
      ref={ref}
      data-testid="page-hero"
      className="about-hero"
    >
      <div className="grid-ticks about-hero-grid" />
      <div className="about-container about-hero-container">
        <div className="about-hero-breadcrumb">
          <p className="label about-hero-crumb">
            <Link
              to="/"
              className="about-hero-home"
              data-testid="breadcrumb-home"
            >
              Index
            </Link>{" "}
            <span className="about-hero-accent">/</span> About
          </p>
          <p className="label about-hero-index">
            02 — drapurv.com
          </p>
        </div>
        <div className="about-hero-layout">
          <MaskLines
            onLoad
            as="h1"
            className="display about-hero-heading"
            lines={["The person", "behind the", <span key="titles" className="about-hero-accent">titles.</span>]}
            testid="page-hero-title"
          />
          <motion.div
            style={{ y }}
            className="about-hero-image"
          >
            <motion.div
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            >
              <Placeholder fig="A1" label="Personal portrait — Dr. Apurv Mehra, off-duty" />
            </motion.div>
          </motion.div>
        </div>
        <FadeUp className="about-hero-intro" delay={0.4}>
          <div className="axis-grad about-hero-rule" />
          <p className="about-hero-description">
            Orthopaedic surgeon, robotic joint replacement specialist, medical
            educator, mentor, entrepreneur, author and motivational speaker.
            But first — a person who believes in people.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
