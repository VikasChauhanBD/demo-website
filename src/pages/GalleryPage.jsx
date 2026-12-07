import { useCallback, useEffect, useState, useRef } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";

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

const TONES = {
  dark: "bg-[#05080B] text-white",
  slate: "bg-[#0E1A24] text-white",
  light: "bg-white text-[#05080B]",
};

const Section = ({ tone = "dark", className = "", children, testid }) => (
  <section data-testid={testid} className={`relative overflow-hidden ${TONES[tone]} ${className}`}>
    <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-10 lg:py-36">{children}</div>
  </section>
);

const PageHero = ({ crumb, title, intro, fig, figLabel, index = "01", testid = "page-hero" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  return (
    <section ref={ref} data-testid={testid} className="relative overflow-hidden bg-[#05080B] pt-28 text-white lg:min-h-screen lg:pt-36">
      <div className="grid-ticks absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-[1600px] px-5 pb-16 sm:px-10">
        <div className="flex items-center justify-between">
          <p className="label text-white/60"><Link to="/" className="hover:text-white" data-testid="breadcrumb-home">Index</Link> <span className="text-[#00B4F0]">/</span> {crumb}</p>
          <p className="label hidden text-white/50 sm:block">{index} — drapurv.com</p>
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <MaskLines onLoad as="h1" className="display relative z-10 text-[16vw] lg:col-span-8 lg:text-[9.5vw]" lines={title} testid="page-hero-title" />
          <motion.div style={{ y }} className="lg:col-span-4 lg:-ml-24 lg:mt-24">
            <motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}>
              <Placeholder fig={fig} label={figLabel} ratio="aspect-[4/5]" />
            </motion.div>
          </motion.div>
        </div>
        <FadeUp className="mt-12 grid lg:grid-cols-12" delay={0.4}>
          <div className="axis-grad mb-8 h-px lg:col-span-12" />
          <p className="max-w-xl text-lg leading-relaxed text-white/80 lg:col-span-6 lg:col-start-7 lg:text-xl">{intro}</p>
        </FadeUp>
      </div>
    </section>
  );
};

const CATS = ["All", "Professional", "Teaching", "Motivational", "Students", "Events", "Conferences", "Personal", "Vidya Jeevan"];
const RATIOS = ["aspect-[3/4]", "aspect-[4/3]", "aspect-square", "aspect-[4/5]", "aspect-[16/10]", "aspect-[2/3]"];
const ITEMS = CATS.slice(1).flatMap((c, ci) =>
  [0, 1].map((k) => ({ id: `${ci}-${k}`, cat: c, fig: `G${String(ci * 2 + k + 1).padStart(2, "0")}`, label: `${c} — photograph ${k + 1}`, ratio: RATIOS[(ci * 2 + k) % RATIOS.length] }))
);

const Lightbox = ({ items, index, onClose, onStep }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    window.__lenis?.stop();
    return () => { window.removeEventListener("keydown", onKey); window.__lenis?.start(); };
  }, [onClose, onStep]);
  const it = items[index];
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex flex-col bg-[#05080B] text-white" data-testid="gallery-lightbox">
      <div className="flex items-center justify-between px-5 py-5 sm:px-10">
        <p className="label text-white/70"><span className="text-[#00B4F0]">{String(index + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")} — {it.cat}</p>
        <button onClick={onClose} data-testid="lightbox-close" className="label h-11 border border-white/30 px-4 hover:border-[#00B4F0] hover:text-[#00B4F0]">Close ✕</button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-5 pb-8">
        <AnimatePresence initial={false}>
          <motion.div key={it.id} initial={{ opacity: 0, scale: 0.96, clipPath: "inset(8% 8% 8% 8%)" }} animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }} exit={{ opacity: 0, position: "absolute" }}
            transition={{ duration: 0.6, ease: EASE }} className="w-full max-w-[min(90vw,calc(72vh*1.2))]">
            <Placeholder fig={it.fig} label={it.label} ratio={it.ratio} className="max-h-[72vh]" />
          </motion.div>
        </AnimatePresence>
        <button onClick={() => onStep(-1)} data-testid="lightbox-prev" className="absolute left-3 top-1/2 h-14 w-14 -translate-y-1/2 border border-white/30 bg-[#05080B] text-xl hover:bg-[#00B4F0] hover:text-[#05080B] sm:left-10">←</button>
        <button onClick={() => onStep(1)} data-testid="lightbox-next" className="absolute right-3 top-1/2 h-14 w-14 -translate-y-1/2 border border-white/30 bg-[#05080B] text-xl hover:bg-[#00B4F0] hover:text-[#05080B] sm:right-10">→</button>
      </div>
    </motion.div>
  );
};

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const items = cat === "All" ? ITEMS : ITEMS.filter((i) => i.cat === cat);
  const step = useCallback((d) => setOpen((o) => (o + d + items.length) % items.length), [items.length]);
  const close = useCallback(() => setOpen(null), []);
  return (
    <div data-testid="gallery-page">
      <PageHero crumb="Gallery" index="04" title={["Frames", "of a life", <span key="g" className="text-[#00B4F0]">in motion.</span>]} fig="G00" figLabel="Signature photograph — to be selected"
        intro="Professional portraits, teaching moments, motivational sessions, students, events, conferences, personal moments and Vidya Jeevan — an evolving visual record." />
      <Section tone="dark" testid="gallery-grid-section">
        <div className="sticky top-0 z-10 -mx-5 mb-12 flex gap-2 overflow-x-auto bg-[#05080B] px-5 py-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)} data-testid={`gallery-filter-${c.toLowerCase().replace(/\s/g, "-")}`}
              className={`label h-11 shrink-0 border px-4 transition-colors duration-300 ${cat === c ? "border-[#00B4F0] bg-[#00B4F0] text-[#05080B]" : "border-white/25 text-white/80 hover:border-white"}`}>{c}</button>
          ))}
        </div>
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {items.map((it, i) => (
            <FadeUp key={it.id} delay={(i % 3) * 0.06} className="mb-6 break-inside-avoid">
              <button onClick={() => setOpen(i)} data-testid={`gallery-item-${it.id}`} className="group relative block w-full overflow-hidden text-left">
                <div className="transition-transform duration-700 [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"><Placeholder fig={it.fig} label={it.label} ratio={it.ratio} /></div>
                <span className="label absolute bottom-0 left-0 right-0 translate-y-full bg-[#00B4F0] px-5 py-3 text-[#05080B] transition-transform duration-500 group-hover:translate-y-0">View — {it.cat}</span>
              </button>
            </FadeUp>
          ))}
        </div>
      </Section>
      <AnimatePresence>{open !== null && items[open] && <Lightbox items={items} index={open} onClose={close} onStep={step} />}</AnimatePresence>
    </div>
  );
}
