import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { useState, useRef } from "react";
import { Link } from "react-router-dom";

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

const TONES = {
  dark: "bg-[#05080B] text-white",
  slate: "bg-[#0E1A24] text-white",
  light: "bg-white text-[#05080B]",
};

const Section = ({ tone = "dark", className = "", children, testid }) => (
  <section
    data-testid={testid}
    className={`relative overflow-hidden ${TONES[tone]} ${className}`}
  >
    <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-10 lg:py-36">
      {children}
    </div>
  </section>
);

const Eyebrow = ({ n, children, tone }) => (
  <p
    className={`label flex items-center gap-4 ${tone === "light" ? "text-[#05080B]/60" : "text-white/60"}`}
  >
    <span className="text-[#00B4F0]"> {n}</span>
    <span className="h-px w-10 bg-current opacity-40" />
    {children}
  </p>
);

const Arrow = ({ to, href, children, tone = "dark", testid }) => {
  const cls = `group inline-flex items-center gap-5 border-b-2 border-[#00B4F0] pb-3 text-[13px] font-semibold uppercase tracking-[0.22em] ${tone === "light" ? "text-[#05080B]" : "text-white"}`;
  const inner = (
    <>
      {children}
      <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">
        →
      </span>
    </>
  );
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cls}
      data-testid={testid}
    >
      {inner}
    </a>
  ) : (
    <Link to={to} className={cls} data-testid={testid}>
      {inner}
    </Link>
  );
};

const PageHero = ({
  crumb,
  title,
  intro,
  fig,
  figLabel,
  index = "01",
  testid = "page-hero",
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  return (
    <section
      ref={ref}
      data-testid={testid}
      className="relative overflow-hidden bg-[#05080B] pt-28 text-white lg:min-h-screen lg:pt-36"
    >
      <div className="grid-ticks absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-[1600px] px-5 pb-16 sm:px-10">
        <div className="flex items-center justify-between">
          <p className="label text-white/60">
            <Link
              to="/"
              className="hover:text-white"
              data-testid="breadcrumb-home"
            >
              Index
            </Link>{" "}
            <span className="text-[#00B4F0]">/</span> {crumb}
          </p>
          <p className="label hidden text-white/50 sm:block">
            {index} — drapurv.com
          </p>
        </div>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <MaskLines
            onLoad
            as="h1"
            className="display relative z-10 text-[16vw] lg:col-span-8 lg:text-[9.5vw]"
            lines={title}
            testid="page-hero-title"
          />
          <motion.div
            style={{ y }}
            className="lg:col-span-4 lg:-ml-24 lg:mt-24"
          >
            <motion.div
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{ clipPath: "inset(0 0 0% 0)" }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.3 }}
            >
              <Placeholder fig={fig} label={figLabel} ratio="aspect-[4/5]" />
            </motion.div>
          </motion.div>
        </div>
        <FadeUp className="mt-12 grid lg:grid-cols-12" delay={0.4}>
          <div className="axis-grad mb-8 h-px lg:col-span-12" />
          <p className="max-w-xl text-lg leading-relaxed text-white/80 lg:col-span-6 lg:col-start-7 lg:text-xl">
            {intro}
          </p>
        </FadeUp>
      </div>
    </section>
  );
};

const Statement = ({ n, label, lines, note, tone = "light", testid }) => (
  <Section tone={tone} testid={testid}>
    <Eyebrow n={n} tone={tone}>
      {label}
    </Eyebrow>
    <MaskLines
      className="display mt-12 text-[11vw] lg:text-[7vw]"
      lines={lines}
    />
    {note && (
      <p
        className={`label mt-12 ${tone === "light" ? "text-[#05080B]/60" : "text-white/60"}`}
      >
        {note}
      </p>
    )}
  </Section>
);

const Voices = ({
  n = "05",
  label = "Testimonials",
  source = "student",
  tone = "dark",
  count = 3,
  testid = "voices",
}) => {
  const [i, setI] = useState(0);
  return (
    <Section tone={tone} testid={testid}>
      <div className="flex items-end justify-between gap-6">
        <Eyebrow n={n} tone={tone}>
          {label}
        </Eyebrow>
        <div className="flex gap-2">
          {Array.from({ length: count }).map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              data-testid={`${testid}-dot-${k}`}
              className={`label h-11 min-w-11 border px-3 transition-colors duration-300 ${k === i ? "border-[#00B4F0] bg-[#00B4F0] text-[#05080B]" : "border-current/30 opacity-70 hover:opacity-100"}`}
            >
              {String(k + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>
      <div className="relative mt-14 min-h-[42vh]">
        <AnimatePresence initial={false}>
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, position: "absolute" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="top-0 w-full"
          >
            <p className="display text-[9vw] leading-[0.95] lg:text-[5.4vw]">
              <span className="text-[#00B4F0]">“</span>[Real {source}{" "}
              testimonial {String(i + 1).padStart(2, "0")} — to be supplied and
              approved.]<span className="text-[#00B4F0]">”</span>
            </p>
            <footer className="label mt-10 opacity-70">
              — [Name], [
              {source === "patient" ? "Patient, City" : "Batch / College"}]
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
    </Section>
  );
};

const ARCHIVE = [
  {
    y: "[Year]",
    t: "[Memory title — a lecture, a moment, a turning point]",
    f: "S2",
    r: "aspect-[16/10]",
    s: "lg:col-span-7",
  },
  {
    y: "[Year]",
    t: "[Mentorship story — a student's journey]",
    f: "S3",
    r: "aspect-[3/4]",
    s: "lg:col-span-4 lg:col-start-9 lg:mt-40",
  },
  {
    y: "[Year]",
    t: "[Batch photograph and what it meant]",
    f: "S4",
    r: "aspect-square",
    s: "lg:col-span-5 lg:col-start-2 lg:-mt-20",
  },
  {
    y: "[Year]",
    t: "[A moment of motivation before exams]",
    f: "S5",
    r: "aspect-[4/3]",
    s: "lg:col-span-6 lg:col-start-7",
  },
];

export default function Students() {
  return (
    <div data-testid="students-page">
      <PageHero
        crumb="Students"
        index="03"
        title={[
          "They came",
          "for notes.",
          <span key="s" className="text-[#00B4F0]">
            Left with belief.
          </span>,
        ]}
        fig="S1"
        figLabel="Students crowding around after a lecture"
        intro="A community archive of the students he has taught, mentored, motivated — and occasionally made laugh until they forgot the exam stress."
      />
      <Voices
        source="student"
        label="In their words"
        n="01"
        tone="light"
        count={4}
        testid="students-voices"
      />
      <Section tone="dark" testid="students-archive">
        <Eyebrow n="02">The archive / Memories & mentorship</Eyebrow>
        <MaskLines
          className="display mt-8 text-[13vw] lg:text-[7vw]"
          lines={[
            "A community",
            <span key="2" className="text-outline-white">
              archive.
            </span>,
          ]}
        />
        <div className="mt-20 grid gap-14 lg:grid-cols-12 lg:gap-8">
          {ARCHIVE.map((a, i) => (
            <FadeUp key={i} className={a.s}>
              <Placeholder fig={a.f} label={a.t} ratio={a.r} />
              <div className="mt-4 flex items-baseline gap-4">
                <span className="label text-[#00B4F0]">{a.y}</span>
                <p className="text-lg">{a.t}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>
      <Statement
        n="03"
        tone="slate"
        label="The impact"
        note="[Impact figures pending — none are assumed]"
        lines={[
          "Humour",
          "opens the door.",
          <span key="3" className="text-[#00B4F0]">
            Discipline
          </span>,
          "keeps it open.",
        ]}
      />
      <Section tone="light">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <MaskLines
            className="display text-[12vw] lg:text-[6vw]"
            lines={["Were you", "one of them?"]}
          />
          <div className="max-w-sm">
            <p className="mb-8 text-[#05080B]/75">
              Share your story or photographs for the archive.
            </p>
            <Arrow to="/contact" tone="light" testid="students-share-cta">
              Share your story
            </Arrow>
          </div>
        </div>
      </Section>
    </div>
  );
}
