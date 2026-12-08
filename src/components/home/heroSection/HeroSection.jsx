import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./HeroSection.css";

const EASE = [0.16, 1, 0.3, 1];

const VIEW = { once: true, amount: 0.15 };

const lineV = {
  hidden: { y: "108%" },
  show: (i) => ({
    y: "0%",
    transition: { duration: 1.1, ease: EASE, delay: i * 0.09 },
  }),
};

const MaskLines = ({
  lines,
  className = "",
  lineClass = "",
  onLoad = false,
  delay = 0,
  as = "h2",
  testid,
}) => {
  const Tag = motion[as];
  const trigger = onLoad
    ? { animate: "show" }
    : { whileInView: "show", viewport: VIEW };
  return (
    <Tag
      className={className}
      initial="hidden"
      {...trigger}
      data-testid={testid}
      transition={{ delayChildren: delay }}
    >
      {lines.map((l, i) => (
        <span
          key={i}
          className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
        >
          <motion.span
            className={`block ${lineClass}`}
            variants={lineV}
            custom={i + delay * 10}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

const Portrait = () => (
  <motion.div
    className="hero-portrait"
    initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
    animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
    transition={{ duration: 1.6, ease: EASE, delay: 0.5 }}
  >
    <img
      className="hero-section-image"
      src="https://cdn.dribbble.com/userupload/49868920/file/013854edd11877a3261566edc26b54d5.png"
      alt="Dr. Apurv Mehra"
      width={600}
      height={600}
      data-testid="hero-portrait"
      fetchPriority="high"
    />
  </motion.div>
);

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const tX = useTransform(scrollYProgress, [0, 1], ["0%", "-2%"]);
  const tX2 = useTransform(scrollYProgress, [0, 1], ["0%", "4%"]);
  return (
    <section ref={ref} data-testid="hero-section" className="home-hero">
      <div className="hero-grid" aria-hidden="true" />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.8, ease: EASE, delay: 0.9 }}
        className="hero-diagonal-rule"
      />
      <div className="hero-container">
        <div className="label hero-credentials">
          <p>
           
            {" — Orthopaedic & Robotic Joint Replacement Surgeon"}
          </p>
          <p>Educator / Founder / Speaker</p>
        </div>
        <div className="hero-headline">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.2 }}
            className="display hero-honorific"
          >
            Dr.
          </motion.p>
          <motion.div
            style={{ "--hero-name-offset": tX }}
            className="hero-name-line hero-first-name"
          >
            <MaskLines
              onLoad
              as="h1"
              testid="hero-name"
              className="display hero-name leading-[0.8]"
              lines={["APURV"]}
            />
          </motion.div>
          <div className="hero-portrait-spacing">
            <Portrait />
          </div>
          <motion.div
            style={{ "--hero-name-offset": tX2 }}
            className="hero-name-line hero-surname"
          >
            <MaskLines
              onLoad
              delay={0.15}
              as="p"
              className="display hero-name leading-[0.8]"
              lines={["MEHRA"]}
            />
          </motion.div>
        </div>
        <div className="hero-details">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1, ease: EASE }}
            className="hero-introduction"
          >
            {/* <p className="hero-summary">
              A life dedicated to healing, teaching and creating possibilities.
            </p> */}
            {/* <div className="hero-actions">
              <Link
                to="/about"
                data-testid="hero-cta-journey"
                className="group flex items-center justify-between gap-6 bg-[#00B4F0] px-7 py-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#05080B] transition-colors duration-300 hover:bg-white"
              >
                Explore my journey{" "}
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <a
                href="#work"
                data-testid="hero-cta-work"
                onClick={(event) => {
                  const work = document.getElementById("work");
                  if (work && window.__lenis) {
                    event.preventDefault();
                    window.__lenis.scrollTo(work, { offset: -40 });
                  }
                }}
                className="group flex items-center justify-between gap-6 border border-white/40 px-7 py-5 text-[13px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#05080B]"
              >
                Explore my work{" "}
                <span className="transition-transform duration-500 group-hover:translate-y-1">
                  ↓
                </span>
              </a>
            </div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
