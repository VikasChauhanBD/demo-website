import { motion } from "framer-motion";
import "./AboutSection.css";

const EASE = [0.16, 1, 0.3, 1];

const VIEW = { once: true, amount: 0.15 };

const lineV = {
  hidden: { y: "108%" },
  show: (i) => ({
    y: "0%",
    transition: { duration: 1.1, ease: EASE, delay: i * 0.09 },
  }),
};

export const MaskLines = ({
  lines,
  className = "",
  onLoad = false,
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
    >
      {lines.map((line, index) => (
        <span key={index} className="about-line-mask">
          <motion.span className="about-line" variants={lineV} custom={index}>
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

export const FadeUp = ({ children, className = "", delay = 0 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 36 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={VIEW}
    transition={{ duration: 0.9, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

const maskV = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.3, ease: EASE },
  },
};

const MaskImage = ({ children }) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={VIEW}
  >
    <motion.div variants={maskV} className="about-mask-image">
      {children}
    </motion.div>
  </motion.div>
);

const LogoMark = ({ stroke }) => (
  <svg
    width={96}
    height={96}
    viewBox="0 0 32 32"
    aria-hidden="true"
  >
    <path
      d="M4 26 L11 6 L18 26 M7.2 17.5 H14.8 M18 26 L23 13 L28 26"
      fill="none"
      stroke={stroke}
      strokeWidth="2.6"
      strokeLinecap="square"
    />
    <rect x="25.5" y="4.5" width="3.5" height="3.5" fill="#00B4F0" />
  </svg>
);

const Corner = ({ pos }) => (
  <span
    className={`about-photo-corner about-photo-corner-${pos}`}
    aria-hidden="true"
  />
);

export const Placeholder = ({
  fig,
  label,
  tone = "dark",
}) => {
  const dark = tone === "dark";
  return (
    <div
      data-testid={`placeholder-fig-${fig}`}
      className={`about-photo ${dark ? "about-photo-dark hatch" : "about-photo-light hatch-light"}`}
    >
      <Corner pos="top-left" />
      <Corner pos="top-right" />
      <Corner pos="bottom-left" />
      <Corner pos="bottom-right" />
      <div className="about-photo-shade" />
      <div className="about-photo-mark">
        <LogoMark stroke={dark ? "#FFFFFF" : "#05080B"} />
      </div>

      <div className="about-photo-content">
        <img
          src="https://cdn.dribbble.com/userupload/49867520/file/499e17685f96ccd824b69809ae10b4d8.jpg"
          alt=""
        />
        <div className="about-photo-caption">[ {label} ]</div>
      </div>
    </div>
  );
};

export function Section({ tone = "dark", className = "", children, testid }) {
  return (
    <section className={`about-section about-tone-${tone} ${className}`} data-testid={testid}>
      <div className="about-container about-section-content">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }) {
  return <p className="label about-eyebrow">{children}</p>;
}

export const Chapter = ({
  label,
  title,
  children,
  fig,
  figLabel,
  flip = false,
  cta,
  className,
}) => (
  <Section tone="light" className={className}>
    <div className={`about-chapter${flip ? " about-chapter-reversed" : ""}`}>
      <div className="about-chapter-image">
        <MaskImage>
          <Placeholder fig={fig} label={figLabel} tone="light" />
        </MaskImage>
      </div>
      <div className="about-chapter-copy">
        <Eyebrow>{label}</Eyebrow>
        <MaskLines className="display about-chapter-heading" lines={title} />
        <FadeUp className="about-chapter-body">{children}</FadeUp>
        {cta && <div className="about-chapter-cta">{cta}</div>}
      </div>
    </div>
  </Section>
);
