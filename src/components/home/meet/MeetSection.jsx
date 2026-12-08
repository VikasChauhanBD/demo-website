import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import "./MeetSection.css";

const EASE = [0.16, 1, 0.3, 1];
const VIEWPORT = { once: true, amount: 0.15 };
const HEADING_LINES = ["The person", "behind the", "practice."];

const headingVariants = {
  hidden: { y: "108%" },
  show: (index) => ({
    y: "0%",
    transition: { duration: 1.1, ease: EASE, delay: index * 0.09 },
  }),
};

const portraitVariants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.3, ease: EASE },
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT,
};

const FACETS = [
  {
    title: "Doctor",
    description:
      "Orthopaedic and robotic joint replacement surgeon who listens first.",
  },
  {
    title: "Educator",
    description:
      "Known for a bold, engaging — and famously humorous — teaching style.",
  },
  {
    title: "Mentor",
    description:
      "Believes in people, then holds them to discipline and consistency.",
  },
  {
    title: "Entrepreneur",
    description: "Builds platforms and spaces that outlive the classroom.",
  },
];

export const Meet = () => {
  const reduceMotion = useReducedMotion();
  const revealMask = {
    initial: reduceMotion ? false : "hidden",
    whileInView: "show",
    viewport: VIEWPORT,
  };
  const reveal = reduceMotion ? { initial: false } : fadeUp;

  return (
    <section data-testid="meet-section" className="meet-section">
      <div className="meet-layout">
        <motion.div className="meet-portrait" {...revealMask}>
          <motion.img
            className="meet-main-portrait"
            src="https://cdn.dribbble.com/userupload/49867515/file/1d0a0570a10c4e9b5921de0cca0c793e.jpg"
            alt="Dr. Apurv Mehra"
            loading="lazy"
            decoding="async"
            variants={portraitVariants}
          />
        </motion.div>
        <div className="meet-content">
          <p className="label meet-eyebrow">
            <span className="meet-eyebrow-rule" aria-hidden="true" />
            Meet Dr. Apurv Mehra
          </p>
          <motion.h2
            className="meet-heading"
            aria-label={HEADING_LINES.join(" ")}
            {...revealMask}
          >
            {HEADING_LINES.map((line, index) => (
              <span key={line} className="meet-heading-mask">
                <motion.span
                  className="meet-heading-line"
                  variants={headingVariants}
                  custom={index}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h2>
          <motion.p
            className="meet-biography"
            {...reveal}
            transition={{ duration: 0.9, ease: EASE }}
          >
            Strong personality. Bold approach. An open door. Long before the
            titles, he was a medical student who believed that discipline,
            determination and humour could change how people learn — and how
            they heal.
          </motion.p>
          <ul className="meet-facets">
            {FACETS.map(({ title, description }, index) => (
              <motion.li
                key={title}
                className="meet-facet"
                {...reveal}
                transition={{ duration: 0.9, ease: EASE, delay: index * 0.06 }}
              >
                <span className="label meet-facet-number">0{index + 1}</span>
                <div>
                  <p className="meet-facet-title">{title}</p>
                  <p className="meet-facet-description">{description}</p>
                </div>
              </motion.li>
            ))}
          </ul>
          <Link to="/about" className="meet-cta" data-testid="meet-cta-know-me">
          Read about Dr. Apurv Mehra
            <span className="meet-cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};
