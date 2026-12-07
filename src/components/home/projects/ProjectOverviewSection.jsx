import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { VENTURES } from "../../../data/projects";

const EASE = [0.16, 1, 0.3, 1];

const VIEW = { once: true, amount: 0.15 };

const lineV = {
  hidden: { y: "108%" },
  show: (i) => ({ y: "0%", transition: { duration: 1.1, ease: EASE, delay: i * 0.09 } }),
};

const MaskLines = ({ lines, className = "", lineClass = "", onLoad = false, delay = 0, as = "h2", testid }) => {
  const Tag = motion[as];
  const trigger = onLoad ? { animate: "show" } : { whileInView: "show", viewport: VIEW };
  return (
    <Tag className={className} initial="hidden" {...trigger} data-testid={testid} transition={{ delayChildren: delay }}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
          <motion.span className={`block ${lineClass}`} variants={lineV} custom={i + delay * 10}>{l}</motion.span>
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
  <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M4 26 L11 6 L18 26 M7.2 17.5 H14.8 M18 26 L23 13 L28 26" fill="none" stroke={stroke} strokeWidth="2.6" strokeLinecap="square" />
    <rect x="25.5" y="4.5" width="3.5" height="3.5" fill="#00B4F0" />
  </svg>
);

const Corner = ({ pos }) => (
  <span className={`absolute ${pos} h-3 w-3 border-[#00B4F0]`} aria-hidden="true" />
);

const Placeholder = ({ fig = "00", label = "Photograph", ratio = "aspect-[4/5]", tone = "dark", className = "", testid }) => {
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
      <div className="absolute left-5 top-5 label !text-[11px] opacity-80">FIG. {fig}</div>
      <div className="absolute right-5 top-5 label !text-[11px] text-[#00B4F0]">Placeholder</div>
      <div className="absolute bottom-5 left-5 right-5">
        <div className="label !text-[11px] opacity-70">Replace with real photo</div>
        <div className="mt-1 text-sm font-medium leading-snug">[ {label} ]</div>
      </div>
    </div>
  );
};

const Eyebrow = ({ n, children, tone }) => (
  <p className={`label flex items-center gap-4 ${tone === "light" ? "text-[#05080B]/60" : "text-white/60"}`}>
    <span className="text-[#00B4F0]">§ {n}</span><span className="h-px w-10 bg-current opacity-40" />{children}
  </p>
);

const ALIGN = ["", "lg:pl-[16vw]", "lg:pl-[6vw]", "lg:pl-[24vw]", "lg:pl-[10vw]", "lg:pl-[2vw]"];

const Row = ({ v, i, onEnter }) => (
  <Link to={v.to} data-testid={`venture-${v.slug}`} onMouseEnter={() => onEnter(i)}
    className="group relative block border-b border-white/15 py-8 lg:py-10">
    <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#00B4F0] transition-transform duration-700 group-hover:scale-x-100" />
    <div className={`flex flex-col gap-4 lg:flex-row lg:items-end lg:gap-10 ${ALIGN[i]}`}>
      <span className="display text-6xl text-outline-white transition-colors duration-500 group-hover:text-[#00B4F0] lg:text-[7vw]" style={{ WebkitTextStrokeColor: undefined }}>{v.n}</span>
      <div className="flex-1">
        <p className="label text-[#00B4F0]">{v.tag}</p>
        <p className="display mt-3 text-[11vw] leading-[0.9] transition-transform duration-700 [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:translate-x-4 lg:text-[5.4vw]">{v.name}</p>
      </div>
      <div className="flex items-end justify-between gap-8 lg:w-[26%] lg:flex-col lg:items-start">
        <p className="max-w-xs text-[15px] leading-relaxed text-white/70">{v.line}</p>
        <span className="label flex items-center gap-3 whitespace-nowrap text-white">Enter <span className="inline-block h-px w-8 bg-white transition-[width] duration-500 group-hover:w-16 group-hover:bg-[#00B4F0]" /></span>
      </div>
    </div>
    <div className="mt-6 lg:hidden"><Placeholder fig={`05.${v.n}`} label={v.fig} ratio={i % 2 ? "aspect-[16/9]" : "aspect-[4/3]"} /></div>
  </Link>
);

export const Ventures = () => {
  const [active, setActive] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22 });
  const sy = useSpring(y, { stiffness: 160, damping: 22 });
  const onMove = (e) => { x.set(e.clientX); y.set(e.clientY); };
  const v = active !== null ? VENTURES[active] : null;
  return (
    <section id="work" data-testid="ventures-section" className="relative bg-[#05080B] text-white" onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
      <div className="mx-auto max-w-[1600px] px-5 py-28 sm:px-10 lg:py-40">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <Eyebrow n="05">Projects & Ventures</Eyebrow>
            <MaskLines className="display mt-10 text-[13vw] lg:text-[7.4vw]" lines={["More than", "a profession.", <span key="m" className="text-axis">A purpose in motion.</span>]} />
          </div>
          <FadeUp className="flex items-end lg:col-span-3">
            <p className="text-[15px] leading-relaxed text-white/75">Six ventures. Each a different expression of one belief — that care, knowledge and opportunity should travel further than one person can.</p>
          </FadeUp>
        </div>
        <div className="mt-20 border-t border-white/15">
          {VENTURES.map((ven, i) => <Row key={ven.slug} v={ven} i={i} onEnter={setActive} />)}
        </div>
      </div>
      <motion.div style={{ left: sx, top: sy }} className="pointer-events-none fixed z-40 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
        <AnimatePresence>
          {v && (
            <motion.div key={v.slug} initial={{ clipPath: "inset(50% 50% 50% 50%)", rotate: -4 }} animate={{ clipPath: "inset(0% 0% 0% 0%)", rotate: 0 }} exit={{ clipPath: "inset(50% 50% 50% 50%)", opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE }} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ width: active % 2 ? 360 : 300 }}>
              <Placeholder fig={`05.${v.n}`} label={v.fig} ratio={active % 2 ? "aspect-[4/3]" : "aspect-[3/4]"} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
