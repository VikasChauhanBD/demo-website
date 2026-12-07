import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import "./HeroSection.css";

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

const ROLES = ["Surgeon.", "Educator.", "Entrepreneur.", "Mentor."];

const Portrait = ({ scrollY }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <motion.div style={{ y: scrollY }} className="relative mx-auto w-[78%] sm:w-[52%] lg:absolute lg:right-[10%] lg:top-[11%] lg:mx-0 lg:w-[25vw]" onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
      <div style={{ perspective: 1200 }}>
        <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.6, ease: EASE, delay: 0.5 }}>
          <Placeholder fig="01" label="Hero portrait — Dr. Apurv Mehra, candid, natural light" ratio="aspect-[3/4]" testid="hero-portrait" />
          <div className="absolute -left-4 top-1/2 h-[45%] w-[3px] -translate-y-1/2 axis-grad-v" style={{ transform: "translateZ(40px)" }} />
        </motion.div>
      </div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="label mt-4 flex justify-between text-white/60">
        <span>Fig. 01 — The person</span><span className="text-[#00B4F0]">■ drapurv.com</span>
      </motion.p>
    </motion.div>
  );
};

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const pY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const tX = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const tX2 = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  return (
    <section ref={ref} data-testid="hero-section" className="home-hero">
      <div className="grid-ticks absolute inset-0 opacity-50" />
      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.8, ease: EASE, delay: 0.9 }}
        className="absolute left-[-10%] top-[58%] hidden h-px w-[130%] origin-left -rotate-[8deg] bg-[#00B4F0]/70 lg:block" />
      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-10">
        <div className="flex items-center justify-between pt-6">
          <p className="label text-white/60"><span className="text-[#00B4F0]">§ 01</span> — Orthopaedic & Robotic Joint Replacement Surgeon</p>
          <p className="label hidden text-white/60 md:block">Educator / Founder / Speaker</p>
        </div>
        <div className="relative mt-10 lg:mt-6">
          <motion.p initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.2 }} className="display text-[9vw] text-[#00B4F0] lg:absolute lg:-top-2 lg:left-1 lg:text-[3.2vw]">Dr.</motion.p>
          <motion.div style={{ x: tX }} className="relative z-0">
            <MaskLines onLoad as="h1" testid="hero-name" className="display text-[27vw] leading-[0.8] lg:text-[21vw]" lines={["APURV"]} />
          </motion.div>
          <div className="mt-8 lg:mt-0"><Portrait scrollY={pY} /></div>
          <motion.div style={{ x: tX2 }} className="pointer-events-none relative z-20 mt-6 lg:mt-[-2vw] lg:pl-[14vw]">
            <MaskLines onLoad delay={0.15} as="p" className="display text-[27vw] leading-[0.8] lg:text-[21vw]" lines={["MEHRA"]} />
          </motion.div>
        </div>
        <div className="relative z-30 mt-12 grid gap-10 pb-20 lg:mt-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {ROLES.map((r, i) => (
                <motion.span key={r} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.12, duration: 0.8, ease: EASE }}
                  className={`text-2xl font-medium tracking-tight sm:text-3xl ${i === 0 ? "text-[#00B4F0]" : ""}`}>{r}</motion.span>
              ))}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 1, ease: EASE }} className="lg:col-span-5 lg:col-start-8">
            <p className="text-lg leading-relaxed text-white/80 sm:text-xl">A life dedicated to healing, teaching and creating possibilities.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/about" data-testid="hero-cta-journey" className="group flex items-center justify-between gap-6 bg-[#00B4F0] px-7 py-5 text-[13px] font-semibold uppercase tracking-[0.2em] text-[#05080B] transition-colors duration-300 hover:bg-white">
                Explore my journey <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
              <a href="#work" data-testid="hero-cta-work" onClick={(e) => { e.preventDefault(); window.__lenis?.scrollTo("#work", { offset: -40 }) ?? document.getElementById("work")?.scrollIntoView(); }}
                className="group flex items-center justify-between gap-6 border border-white/40 px-7 py-5 text-[13px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#05080B]">
                Explore my work <span className="transition-transform duration-500 group-hover:translate-y-1">↓</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
