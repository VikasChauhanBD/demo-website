import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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

const maskV = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.3, ease: EASE } },
};

const MaskImage = ({ children, className = "" }) => (
  <motion.div className={className} initial="hidden" whileInView="show" viewport={VIEW}>
    <motion.div variants={maskV} className="h-full w-full">{children}</motion.div>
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

const Arrow = ({ to, href, children, tone = "dark", testid }) => {
  const cls = `group inline-flex items-center gap-5 border-b-2 border-[#00B4F0] pb-3 text-[13px] font-semibold uppercase tracking-[0.22em] ${tone === "light" ? "text-[#05080B]" : "text-white"}`;
  const inner = (<>{children}<span className="inline-block transition-transform duration-500 group-hover:translate-x-2">→</span></>);
  return href ? <a href={href} target="_blank" rel="noreferrer" className={cls} data-testid={testid}>{inner}</a> : <Link to={to} className={cls} data-testid={testid}>{inner}</Link>;
};

const FACETS = [
  { k: "Doctor", t: "Orthopaedic and robotic joint replacement surgeon who listens first." },
  { k: "Educator", t: "Known for a bold, engaging — and famously humorous — teaching style." },
  { k: "Mentor", t: "Believes in people, then holds them to discipline and consistency." },
  { k: "Entrepreneur", t: "Builds platforms and spaces that outlive the classroom." },
];

export const Meet = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  return (
    <section ref={ref} data-testid="meet-section" className="relative overflow-hidden bg-[#0E1A24] text-white">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-28 sm:px-10 lg:grid-cols-12 lg:py-40">
        <div className="relative lg:col-span-6">
          <MaskImage><Placeholder fig="03" label="Candid — Dr. Apurv Mehra mid-laugh with students" ratio="aspect-[4/5]" /></MaskImage>
          <motion.div style={{ y }} className="absolute -bottom-10 right-0 w-[42%] border-[6px] border-[#0E1A24] lg:-right-16">
            <Placeholder fig="03b" label="Detail — hands, notes, chalk" ratio="aspect-square" />
          </motion.div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
          <Eyebrow n="03">Meet Dr. Apurv Mehra</Eyebrow>
          <MaskLines className="display mt-8 text-[14vw] sm:text-7xl lg:text-[5.6vw]" lines={["The person", "behind the", <span key="p" className="text-[#00B4F0]">practice.</span>]} />
          <FadeUp className="mt-10 text-lg leading-relaxed text-white/80">
            Strong personality. Bold approach. An open door. Long before the titles, he was a medical student who believed that discipline, determination and humour could change how people learn — and how they heal.
          </FadeUp>
          <ul className="mt-12 border-t border-white/15">
            {FACETS.map((f, i) => (
              <FadeUp key={f.k} delay={i * 0.06}>
                <li className="group flex gap-6 border-b border-white/15 py-5">
                  <span className="label pt-2 text-[#00B4F0]">0{i + 1}</span>
                  <div>
                    <p className="text-2xl font-medium tracking-tight transition-colors duration-300 group-hover:text-[#00B4F0]">{f.k}</p>
                    <p className="mt-1 text-[15px] text-white/70">{f.t}</p>
                  </div>
                </li>
              </FadeUp>
            ))}
          </ul>
          <div className="mt-12"><Arrow to="/about" testid="meet-cta-know-me">Get to know me</Arrow></div>
        </div>
      </div>
    </section>
  );
};
