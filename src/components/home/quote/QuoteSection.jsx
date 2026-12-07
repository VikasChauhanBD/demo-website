import { motion } from "framer-motion";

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

export const Quote = () => (
  <section data-testid="quote-section" className="relative overflow-hidden bg-white text-[#05080B]">
    <div className="mx-auto max-w-[1600px] px-5 py-28 sm:px-10 lg:py-44">
      <div className="flex items-center justify-between">
        <p className="label text-[#05080B]/60"><span className="text-[#00B4F0]">§ 02</span> — In his words</p>
        <p className="label border border-[#05080B]/20 px-3 py-2 text-[#05080B]/70" data-testid="quote-placeholder-tag">Placeholder — final quote awaiting approval</p>
      </div>
      <MaskLines className="display mt-16 text-[12.5vw] leading-[0.9] lg:text-[8.6vw]" testid="quote-text"
        lines={[
          <span key="1">Discipline</span>,
          <span key="2" className="lg:pl-[18vw]">is the <span className="text-[#00B4F0]">quiet</span></span>,
          <span key="3">surgery we</span>,
          <span key="4" className="lg:pl-[30vw]"><span className="text-outline-ink">perform</span> on</span>,
          <span key="5">ourselves.</span>,
        ]} />
      <FadeUp className="mt-16 grid gap-6 border-t border-[#05080B]/15 pt-8 lg:grid-cols-12">
        <p className="label lg:col-span-3">— Dr. Apurv Mehra</p>
        <p className="text-[15px] leading-relaxed text-[#05080B]/70 lg:col-span-5 lg:col-start-8">
          [Placeholder statement. Replace with the approved quote from Dr. Apurv Mehra.]
        </p>
      </FadeUp>
    </div>
  </section>
);
