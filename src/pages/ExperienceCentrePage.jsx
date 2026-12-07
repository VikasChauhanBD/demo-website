import { LINKS } from "../data/projects";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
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

const ExternalGate = ({ name, href, note, testid }) => (
  <section data-testid={testid} className="relative overflow-hidden bg-[#05080B] text-white">
    <div className="axis-grad h-[3px]" />
    <a href={href || undefined} target="_blank" rel="noreferrer" aria-disabled={!href} className="group mx-auto block max-w-[1600px] px-5 py-24 sm:px-10 lg:py-32" data-testid={`${testid}-link`}>
      <p className="label text-[#00B4F0]">Official website {href ? "" : "— link pending"}</p>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
        <p className="display text-[14vw] transition-colors duration-500 group-hover:text-[#00B4F0] lg:text-[8vw]">{name}</p>
        <span className="display text-[14vw] transition-transform duration-700 group-hover:-rotate-45 lg:text-[8vw]">↗</span>
      </div>
      <p className="mt-6 max-w-xl text-white/75">{note || (href ? href.replace("https://", "") : "[Official website URL to be supplied]")}</p>
    </a>
  </section>
);

export default function ExperienceCentre() {
  return (
    <div data-testid="experience-page">
      <PageHero crumb="My Work / Vidya Jeevan Experience Centre" index="W03" title={["A place", "to belong,", <span key="l" className="text-[#00B4F0]">learn, grow.</span>]} fig="E1" figLabel="Experience Centre — the main space"
        intro="A learning environment built around Dr. Apurv Mehra's educational vision and the contribution of his father, Mr. Arun Mehra." />
      <Statement n="01" tone="light" label="The vision behind Vidya Jeevan" note="[Vision statement to be confirmed]" lines={["Vidya — knowledge.", <span key="2" className="text-[#00B4F0]">Jeevan — life.</span>]} />
      <Chapter n="02" tone="dark" label="Dr. Apurv Mehra's contribution" fig="E2" figLabel="Dr. Apurv Mehra mentoring at the centre" title={["The educator's", "blueprint."]}>
        <p>[How Dr. Apurv Mehra shaped the centre — its programmes, mentorship and approach. Content pending.]</p>
      </Chapter>
      <Section tone="slate" testid="experience-father">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5"><Placeholder fig="E3" label="Portrait — Mr. Arun Mehra" ratio="aspect-[3/4]" /></div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-20">
            <Eyebrow n="03">The influence of Mr. Arun Mehra</Eyebrow>
            <MaskLines className="display mt-8 text-[13vw] lg:text-[6.5vw]" lines={["A father's", <span key="2" className="text-[#00B4F0]">foundation.</span>]} />
            <FadeUp className="mt-8 space-y-4 text-lg leading-relaxed text-white/80">
              <p>[The contribution and influence of Mr. Arun Mehra — his values, his role in Vidya Jeevan, and his legacy. To be written with the family.]</p>
            </FadeUp>
          </div>
        </div>
      </Section>
      <Statement n="04" tone="light" label="Philosophy of the centre" note="[Philosophy to be approved]" lines={["Mentorship.", "Learning.", <span key="3" className="text-outline-ink">Community.</span>]} />
      <Section tone="dark" testid="experience-photos">
        <Eyebrow n="05">Photographs & experiences</Eyebrow>
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {["Workshop", "Library corner", "Group discussion", "Celebration", "Mentoring circle", "Evening session"].map((l, i) => (
            <Placeholder key={l} fig={`E${i + 4}`} label={l} ratio={i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"} className={i === 0 ? "col-span-2 row-span-2 lg:aspect-auto" : ""} />
          ))}
        </div>
      </Section>
      <ExternalGate name="Vidya Jeevan" href={LINKS.vidyaJeevan} testid="experience-external" />
    </div>
  );
}
