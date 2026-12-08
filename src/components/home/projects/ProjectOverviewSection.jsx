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

function PreviewPlaceholder({ figure, label }) {
  return (
    <div className="ventures-placeholder hatch" data-testid={`placeholder-fig-${figure}`}>
      <span className="label ventures-placeholder-number">FIG. {figure}</span>
      <span className="label ventures-placeholder-tag">Placeholder</span>
      <LogoMark size={96} className="ventures-placeholder-mark" />
      <div className="ventures-placeholder-caption">
        <p className="label">Replace with real photo</p>
        <p>[ {label} ]</p>
      </div>
    </div>
  );
}

function VenturePreview({ venture, loading }) {
  const [failedImage, setFailedImage] = useState(null);

  if (!venture.image || failedImage === venture.image) {
    return <PreviewPlaceholder figure={`05.${venture.n}`} label={venture.fig} />;
  }

  return (
    <img
      className="ventures-preview-image"
      src={venture.image}
      alt={venture.fig}
      loading={loading}
      decoding="async"
      onError={() => setFailedImage(venture.image)}
    />
  );
}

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
      <VenturePreview venture={venture} loading="lazy" />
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
        "(min-width: 64rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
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
            <p className="label ventures-eyebrow">Projects &amp; Ventures</p>
            <h2 className="display ventures-heading" data-reveal>
              <span className="ventures-heading-mask"><span>More than</span></span>
              <span className="ventures-heading-mask"><span>a profession.</span></span>
              <span className="ventures-heading-mask">
                <span className="text-axis">A purpose in motion.</span>
              </span>
            </h2>
          </div>
          <p className="ventures-introduction">
            Six ventures. Each a different expression of one belief — that
            care, knowledge and opportunity should travel further than one
            person can.
          </p>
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
              className={`ventures-hover-frame${active % 2 ? " ventures-hover-frame-wide" : ""}`}
            >
              <VenturePreview venture={venture} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
