import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import "./ProfessionSection.css";

const EASE = [0.16, 1, 0.3, 1];
const VIEWPORT = { once: true, amount: 0.15 };

const STATS = [
  ["[15]+", "Years in practice", "years"],
  ["[0000]+", "Joint procedures", "joint"],
  ["[MS Ortho]", "Qualification", "qualification"],
  ["[Hospital]", "Affiliation", "affiliation"],
];

const EXPERTISE = [
  "Robotic Knee Replacement",
  "His Treatment Procedures",
  "Robotic Hip Replacement",
  "Joint Replacement Surgery",
  "Other Orthopaedic Care",
];

const headingVariants = {
  hidden: { y: "108%" },
  visible: (index) => ({
    y: "0%",
    transition: { duration: 1.1, ease: EASE, delay: index * 0.09 },
  }),
};

const photoVariants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.3, ease: EASE },
  },
};

export const Doctor = () => {
  const reducedMotion = useReducedMotion();
  const reveal = {
    initial: reducedMotion ? false : "hidden",
    whileInView: "visible",
    viewport: VIEWPORT,
  };

  return (
    <section data-testid="doctor-section" className="profession-section">
      <header className="profession-header">
        <p className="label profession-eyebrow">
          <span className="profession-eyebrow-rule" aria-hidden="true" />
          The Doctor
        </p>
        <motion.h2
          className="profession-heading"
          aria-label="Precision with care."
          {...reveal}
        >
          <span className="profession-heading-mask">
            <motion.span
              className="profession-heading-line"
              variants={headingVariants}
              custom={0}
            >
              Precision{" "}
              <span className="profession-heading-continuation">
                with care.
              </span>
            </motion.span>
          </span>
        </motion.h2>
      </header>

      <div className="profession-layout">
        <motion.div
          className="profession-introduction"
          initial={reducedMotion ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <p className="profession-summary">
            An orthopaedic surgeon and robotic joint replacement specialist —
            patients describe accurate diagnosis, transparent advice and the
            feeling of being genuinely understood.
          </p>
          <dl className="profession-stats">
            {STATS.map(([value, label, id]) => (
              <div
                key={id}
                className="profession-stat"
                data-testid={`doctor-stat-${id}`}
              >
                <dt className="profession-stat-value">{value}</dt>
                <dd className="label profession-stat-label">{label}</dd>
              </div>
            ))}
          </dl>
          <p className="label profession-stat-note">
            Bracketed figures are placeholders — to be verified.
          </p>
          <Link
            to="/vidya-jeevan-clinic"
            className="profession-cta"
            data-testid="doctor-cta-practice"
          >
            Explore his medical practice
            <span className="profession-cta-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </motion.div>

        <div className="profession-expertise">
          <motion.div {...reveal}>
            <motion.figure
              className="profession-photo"
              data-testid="placeholder-fig-04"
              variants={photoVariants}
            >
              <figcaption className="profession-photo-caption">
                <img
                  src="https://cdn.dribbble.com/userupload/49854240/file/5295dfdec20e37615fc9c29ad25d5d7d.webp"
                  alt=""
                />
                <span className="profession-photo-description">
                  [Dr. Apurv Mehra in theatre with robotic system — documentary]
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
          <ul className="profession-expertise-list">
            {EXPERTISE.map((title, index) => (
              <li
                key={title}
                className="profession-expertise-item"
                data-testid={`expertise-${index}`}
              >
                <span className="profession-expertise-title">{title}</span>
                <span className="label profession-expertise-number">
                  0{index + 1}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
