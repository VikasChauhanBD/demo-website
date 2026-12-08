import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { VENTURES } from "../../../data/projects";
import "./ProjectOverviewSection.css";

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

const FadeUp = ({ children, className = "", delay = 0, y = 36, ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={VIEW}
    transition={{ duration: 0.9, ease: EASE, delay }}
    {...rest}
  >
    {children}
  </motion.div>
);

const LogoMark = ({ size = 32, stroke = "#FFFFFF", className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    className={className}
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
    className={`absolute ${pos} h-3 w-3 border-[#00B4F0]`}
    aria-hidden="true"
  />
);

const Placeholder = ({
  fig = "00",
  label = "Photograph",
  ratio = "aspect-[4/5]",
  tone = "dark",
  className = "",
  testid,
}) => {
  const dark = tone === "dark";
  return (
    <div
      data-testid={testid || `placeholder-fig-${fig}`}
      className={`relative overflow-hidden ${ratio} ${dark ? "bg-[#0E1A24] text-white hatch" : "bg-[#EEF1F3] text-[#05080B] hatch-light"} ${className}`}
    >
      <Corner pos="left-3 top-3 border-l border-t" />
      <Corner pos="right-3 top-3 border-r border-t" />
      <Corner pos="left-3 bottom-3 border-l border-b" />
      <Corner pos="right-3 bottom-3 border-r border-b" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.12]">
        <LogoMark size={96} stroke={dark ? "#FFFFFF" : "#05080B"} />
      </div>
      <div className="absolute left-5 top-5 label !text-[11px] opacity-80">
        FIG. {fig}
      </div>
      <div className="absolute right-5 top-5 label !text-[11px] text-[#00B4F0]">
        Placeholder
      </div>
      <div className="absolute bottom-5 left-5 right-5">
        <div className="label !text-[11px] opacity-70">
          Replace with real photo
        </div>
        <div className="mt-1 text-sm font-medium leading-snug">[ {label} ]</div>
      </div>
    </div>
  );
};

const Eyebrow = ({ children, tone }) => (
  <p
    className={`label flex items-center gap-4 ${tone === "light" ? "text-[#05080B]/60" : "text-white/60"}`}
  >
    <span className="h-px w-10 bg-current opacity-40" />
    {children}
  </p>
);

const VenturePreview = ({ venture, ratio, loading }) => {
  const [failedImage, setFailedImage] = useState(null);
  const figure = `05.${venture.n}`;

  if (!venture.image || failedImage === venture.image) {
    return <Placeholder fig={figure} label={venture.fig} ratio={ratio} />;
  }

  return (
    <div className={`ventures-image-frame ${ratio}`}>
      <img
        className="ventures-preview-image"
        src={venture.image}
        alt={venture.fig}
        loading={loading}
        decoding="async"
        onError={() => setFailedImage(venture.image)}
      />
    </div>
  );
};

const VentureRow = ({ venture, index, onPreview, onClearPreview }) => (
  <Link
    to={venture.to}
    data-testid={`venture-${venture.slug}`}
    className="ventures-row"
    onPointerEnter={(event) => {
      if (event.pointerType !== "touch") onPreview(index, event);
    }}
    onPointerLeave={onClearPreview}
  >
    <div className="ventures-row-layout">
      <span className="display text-outline-white ventures-number">
        {venture.n}
      </span>
      <div className="ventures-name-block">
        <p className="label ventures-tag">{venture.tag}</p>
        <p className="display ventures-name">{venture.name}</p>
      </div>
      <div className="ventures-details">
        <p className="ventures-description">{venture.line}</p>
        <span className="label ventures-enter">Enter</span>
      </div>
    </div>
    <div className="ventures-touch-preview">
      <VenturePreview
        venture={venture}
        ratio={index % 2 ? "aspect-[16/9]" : "aspect-[4/3]"}
        loading="lazy"
      />
    </div>
  </Link>
);

export const Ventures = () => {
  const [active, setActive] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22 });
  const sy = useSpring(y, { stiffness: 160, damping: 22 });
  const movePreview = ({ clientX, clientY }) => {
    x.set(clientX);
    y.set(clientY);
  };
  const openPreview = (index, event) => {
    if (
      !window.matchMedia(
        "(min-width: 64rem) and (hover: hover) and (pointer: fine)",
      ).matches
    ) {
      return;
    }
    movePreview(event);
    sx.jump(event.clientX);
    sy.jump(event.clientY);
    setActive(index);
  };
  const clearPreview = () => setActive(null);
  const venture = active === null ? null : VENTURES[active];
  return (
    <section
      id="work"
      data-testid="ventures-section"
      className="ventures-section"
      onPointerMove={movePreview}
      onPointerLeave={clearPreview}
    >
      <div className="ventures-container">
        <div className="ventures-header">
          <div className="ventures-heading-column">
            <Eyebrow>Projects & Ventures</Eyebrow>
            <MaskLines
              className="display ventures-heading"
              lines={[
                "More than",
                "a profession.",
                <span key="m" className="text-axis">
                  A purpose in motion.
                </span>,
              ]}
            />
          </div>
          <FadeUp className="ventures-introduction">
            <p className="ventures-intro-text">
              Six ventures. Each a different expression of one belief — that
              care, knowledge and opportunity should travel further than one
              person can.
            </p>
          </FadeUp>
        </div>
        <div className="ventures-list">
          {VENTURES.map((item, index) => (
            <VentureRow
              key={item.slug}
              venture={item}
              index={index}
              onPreview={openPreview}
              onClearPreview={clearPreview}
            />
          ))}
        </div>
      </div>
      <motion.div
        style={{ left: sx, top: sy }}
        className="ventures-cursor-preview"
        aria-hidden="true"
      >
        <AnimatePresence>
          {venture && (
            <motion.div
              key={venture.slug}
              initial={{ clipPath: "inset(50% 50% 50% 50%)", rotate: -4 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", rotate: 0 }}
              exit={{ clipPath: "inset(50% 50% 50% 50%)", opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ width: active % 2 ? 360 : 300 }}
            >
              <VenturePreview
                venture={venture}
                ratio={active % 2 ? "aspect-[4/3]" : "aspect-[3/4]"}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
