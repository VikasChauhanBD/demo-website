import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useState, useRef } from "react";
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

const TONES = {
  dark: "bg-[#05080B] text-white",
  slate: "bg-[#0E1A24] text-white",
  light: "bg-white text-[#05080B]",
};

const sub = (tone) => (tone === "light" ? "text-[#05080B]/70" : "text-white/75");

const Section = ({ tone = "dark", className = "", children, testid }) => (
  <section data-testid={testid} className={`relative overflow-hidden ${TONES[tone]} ${className}`}>
    <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-10 lg:py-36">{children}</div>
  </section>
);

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

const Chapter = ({ n, label, title, children, tone = "light", fig, figLabel, flip = false, ratio = "aspect-[4/5]", cta, testid }) => (
  <Section tone={tone} testid={testid}>
    <div className={`grid items-start gap-12 lg:grid-cols-12 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <div className={`lg:col-span-5 ${flip ? "lg:col-start-8" : ""}`}>
        <MaskImage><Placeholder fig={fig} label={figLabel} ratio={ratio} tone={tone === "light" ? "light" : "dark"} /></MaskImage>
      </div>
      <div className={`lg:col-span-6 ${flip ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-7"} lg:pt-16`}>
        <Eyebrow n={n} tone={tone}>{label}</Eyebrow>
        <MaskLines className="display mt-8 text-5xl sm:text-6xl lg:text-7xl" lines={title} />
        <FadeUp className={`mt-8 space-y-5 text-base leading-relaxed sm:text-lg ${sub(tone)}`}>{children}</FadeUp>
        {cta && <div className="mt-10">{cta}</div>}
      </div>
    </div>
  </Section>
);

const Statement = ({ n, label, lines, note, tone = "light", testid }) => (
  <Section tone={tone} testid={testid}>
    <Eyebrow n={n} tone={tone}>{label}</Eyebrow>
    <MaskLines className="display mt-12 text-[11vw] lg:text-[7vw]" lines={lines} />
    {note && <p className={`label mt-12 ${tone === "light" ? "text-[#05080B]/60" : "text-white/60"}`}>{note}</p>}
  </Section>
);

const IndexList = ({ items, tone = "dark" }) => (
  <ul className={`border-t ${tone === "light" ? "border-[#05080B]/15" : "border-white/15"}`}>
    {items.map((it, i) => (
      <FadeUp key={it.title} delay={i * 0.05}>
        <li className={`group grid grid-cols-12 items-baseline gap-4 border-b py-7 transition-colors duration-500 ${tone === "light" ? "border-[#05080B]/15 hover:bg-[#05080B] hover:text-white" : "border-white/15 hover:bg-[#0E1A24]"} sm:px-4`}>
          <span className="label col-span-2 text-[#00B4F0] sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
          <span className="col-span-10 text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-3 sm:col-span-6 sm:text-4xl">{it.title}</span>
          <span className="col-span-10 col-start-3 text-[15px] leading-relaxed opacity-75 sm:col-span-5 sm:col-start-auto">{it.text}</span>
        </li>
      </FadeUp>
    ))}
  </ul>
);

const Voices = ({ n = "05", label = "Testimonials", source = "student", tone = "dark", count = 3, testid = "voices" }) => {
  const [i, setI] = useState(0);
  return (
    <Section tone={tone} testid={testid}>
      <div className="flex items-end justify-between gap-6">
        <Eyebrow n={n} tone={tone}>{label}</Eyebrow>
        <div className="flex gap-2">
          {Array.from({ length: count }).map((_, k) => (
            <button key={k} onClick={() => setI(k)} data-testid={`${testid}-dot-${k}`} className={`label h-11 min-w-11 border px-3 transition-colors duration-300 ${k === i ? "border-[#00B4F0] bg-[#00B4F0] text-[#05080B]" : "border-current/30 opacity-70 hover:opacity-100"}`}>
              {String(k + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>
      <div className="relative mt-14 min-h-[42vh]">
        <AnimatePresence initial={false}>
          <motion.blockquote key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20, position: "absolute" }} transition={{ duration: 0.7, ease: EASE }} className="top-0 w-full">
            <p className="display text-[9vw] leading-[0.95] lg:text-[5.4vw]">
              <span className="text-[#00B4F0]">“</span>[Real {source} testimonial {String(i + 1).padStart(2, "0")} — to be supplied and approved.]<span className="text-[#00B4F0]">”</span>
            </p>
            <footer className="label mt-10 opacity-70">— [Name], [{source === "patient" ? "Patient, City" : "Batch / College"}]</footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
    </Section>
  );
};

const STEPS = [
  ["Reach out", "Use the enquiry form or call the clinic to request a consultation."],
  ["Consult", "A first conversation focused on listening — history, imaging, expectations."],
  ["Decide together", "Transparent options, including when surgery is not the answer."],
];

export default function Clinic() {
  return (
    <div data-testid="clinic-page">
      <PageHero crumb="My Work / Vidya Jeevan Clinic" index="W01" title={["Vidya", "Jeevan", <span key="c" className="text-[#00B4F0]">Clinic.</span>]} fig="C1" figLabel="Clinic — reception / consultation room"
        intro="His orthopaedic healthcare initiative — where accurate diagnosis, transparent advice and genuine listening come before any procedure." />
      <Statement n="01" tone="light" label="Vision & philosophy" note="[Clinic vision statement to be confirmed]"
        lines={["Understood", <span key="2">before <span className="text-[#00B4F0]">treated.</span></span>]} />
      <Chapter n="02" tone="dark" label="Robotic knee & hip replacement" fig="C2" figLabel="Robotic-assisted system in theatre" ratio="aspect-[4/3]" title={["Precision", "you can feel", "walking out."]}>
        <p>Robotic-assisted knee and hip replacement allows highly precise planning and placement, tailored to each patient's anatomy.</p>
        <p>[Clinical details, technology used and recovery pathway to be supplied by the clinic.]</p>
      </Chapter>
      <Section tone="slate" testid="clinic-treatments">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><Eyebrow n="03">Treatments & specialisations</Eyebrow>
            <MaskLines className="display mt-8 text-5xl lg:text-6xl" lines={["Other", "orthopaedic", "care."]} /></div>
          <div className="lg:col-span-8"><IndexList items={[
            { title: "Robotic knee replacement", text: "Total and partial knee replacement with robotic assistance." },
            { title: "Robotic hip replacement", text: "Hip replacement planned and performed with robotic precision." },
            { title: "[Treatment]", text: "[Description to be supplied]" },
            { title: "[Treatment]", text: "[Description to be supplied]" },
            { title: "[Treatment]", text: "[Description to be supplied]" },
          ]} /></div>
        </div>
      </Section>
      <Section tone="light" testid="clinic-appointment-info">
        <Eyebrow n="04" tone="light">Appointment information</Eyebrow>
        <div className="mt-14 grid gap-px bg-[#05080B]/15 md:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <FadeUp key={t} delay={i * 0.08} className="bg-white p-8 lg:p-10">
              <p className="display text-7xl text-[#00B4F0]">0{i + 1}</p>
              <p className="mt-8 text-2xl font-medium tracking-tight">{t}</p>
              <p className="mt-3 text-[#05080B]/70">{d}</p>
            </FadeUp>
          ))}
        </div>
        <div className="mt-12 grid gap-6 text-[15px] text-[#05080B]/80 sm:grid-cols-3">
          <p><span className="label block text-[#05080B]/60">Address</span>[Clinic address]</p>
          <p><span className="label block text-[#05080B]/60">Timings</span>[Mon–Sat, 00:00–00:00]</p>
          <p><span className="label block text-[#05080B]/60">Phone</span>[+91 00000 00000]</p>
        </div>
      </Section>
      <Voices source="patient" label="Patient testimonials" n="05" testid="clinic-voices" />
      <section className="bg-[#00B4F0] text-[#05080B]" data-testid="clinic-appointment-cta">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-10 px-5 py-24 sm:px-10 lg:flex-row lg:items-end lg:justify-between">
          <MaskLines className="display text-[13vw] lg:text-[7vw]" lines={["Book a", "consultation."]} />
          <Arrow to="/contact" tone="light" testid="clinic-cta-book">Request an appointment</Arrow>
        </div>
      </section>
    </div>
  );
}
