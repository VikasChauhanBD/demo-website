import { motion, useReducedMotion } from "framer-motion";
import "./QuoteSection.css";

const QUOTE_LINES = [
  ["opening", "Teri Kismat Da Likha Tere Toh Koi Kho Nahin Sakda"],
  ["accent", "Tu Karam Kara Chal Bande Je usdi Mehere Hove"],
  ["closing", "Ta Tenu O Vi Mil Jauga Jo Tera Ho Nahin Sakda"],
];

const lineVariants = {
  hidden: (index) => ({
    x: index % 2 === 0 ? "-110%" : "110%",
    opacity: 0,
  }),
  visible: (index) => ({
    x: "0%",
    opacity: 1,
    transition: {
      duration: 1.3,
      delay: index * 0.15,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export function Quote() {
  const reducedMotion = useReducedMotion();

  return (
    <section data-testid="quote-section" className="quote-section">
      <figure className="quote-container">
        <blockquote className="quote-text" data-testid="quote-text">
          {QUOTE_LINES.map(([name, text], index) => (
            <motion.span
              key={name}
              className={`quote-line-mask quote-line-${name}`}
              initial={reducedMotion ? false : "hidden"}
              whileInView={reducedMotion ? undefined : "visible"}
              viewport={{ amount: 0.15 }}
            >
              <motion.span className="quote-line" custom={index} variants={lineVariants}>
                {name === "opening" && <span className="quote-mark" aria-hidden="true">“</span>}
                {text}
                {name === "closing" && <span className="quote-mark" aria-hidden="true">”</span>}
              </motion.span>
            </motion.span>
          ))}
        </blockquote>
        <figcaption className="quote-attribution">By Dr. Apurv Mehra</figcaption>
      </figure>
    </section>
  );
}
