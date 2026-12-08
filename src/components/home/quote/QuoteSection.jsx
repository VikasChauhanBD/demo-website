import { motion, useReducedMotion } from "framer-motion";
import "./QuoteSection.css";

const EASE = [0.16, 1, 0.3, 1];

const VIEWPORT = { amount: 0.15 };

const QUOTE_LINES = [
  ["opening", "Teri Kismat Da Likha"],
  ["accent", "Tere Toh Koi Kho Nahin Sakda"],
  ["middle", "Tu Karam Kara Chal Bande"],
  ["outline", "Je usdi Mehere Hove"],
  ["outline-left", "Ta Tenu O Vi Mil Jauga"],
  ["closing", "Jo Tera Ho Nahin Sakda"],
];

const lineVariants = {
  hidden: ({ index, reducedMotion }) => ({
    x: reducedMotion ? "0%" : index % 2 === 0 ? "-110%" : "110%",
    opacity: reducedMotion ? 1 : 0,
  }),

  show: ({ index, reducedMotion }) => ({
    x: "0%",
    opacity: 1,
    transition: {
      duration: reducedMotion ? 0 : 1.3,
      ease: EASE,
      delay: reducedMotion ? 0 : index * 0.15,
    },
  }),
};

const QuoteLines = () => {
  const reducedMotion = useReducedMotion();

  return (
    <h2 className="quote-text" data-testid="quote-text">
      {QUOTE_LINES.map(([name, text], index) => (
        <motion.span
          key={text}
          className={`quote-line-mask quote-line-${name}`}
          initial={reducedMotion ? false : "hidden"}
          whileInView="show"
          viewport={VIEWPORT}
        >
          <motion.span
            className="quote-line"
            variants={lineVariants}
            custom={{ index, reducedMotion }}
          >
            {text}
          </motion.span>
        </motion.span>
      ))}
    </h2>
  );
};

export const Quote = () => (
  <section data-testid="quote-section" className="quote-section">
    <div className="quote-container">
      <QuoteLines />
      <p className="quote-attribution">By Dr. Apurv Mehra</p>
    </div>
  </section>
);
