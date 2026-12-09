import { motion, useReducedMotion } from "framer-motion";
import "./QuoteSection.css";

const LINES = [
  { key: "opening", text: "Teri Kismat Da Likha" },
  { key: "second", text: "Tere Toh Koi Kho Nahin Sakda" },
  {
    key: "third",
    text: (
      <>
        Tu Karam Kara Chal Bande <br />
        <span className="quote-accent">Je usdi Mehere Hove</span>
      </>
    ),
  },
  {
    key: "fourth",
    text: (
      <>
        <span className="text-outline-ink">Ta Tenu O Vi Mil Jauga</span>
      </>
    ),
  },
  { key: "closing", text: "Jo Tera Ho Nahin Sakda" },
];

const lineVariants = {
  hidden: (index) => ({ x: index % 2 === 0 ? "-110%" : "110%" }),
  visible: (index) => ({
    x: 0,
    transition: { duration: 1.1, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function Quote() {
  const reducedMotion = useReducedMotion();

  return (
    <section data-testid="quote-section" className="quote-section">
      <figure className="quote-container">
        <blockquote className="display quote-text" data-testid="quote-text">
          {LINES.map(({ key, text }, index) => (
            <motion.span
              key={key}
              className={`quote-line-mask quote-line-mask--${key}`}
              initial={reducedMotion ? false : "hidden"}
              whileInView={reducedMotion ? undefined : "visible"}
              viewport={{ amount: 0.15 }}
            >
              <motion.span
                className="quote-line"
                variants={lineVariants}
                custom={index}
              >
                {text}{" "}
              </motion.span>
            </motion.span>
          ))}
        </blockquote>
        <figcaption className="quote-attribution">— Dr. Apurv Mehra</figcaption>
      </figure>
    </section>
  );
}
