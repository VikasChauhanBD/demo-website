import { motion } from "framer-motion";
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

const EXPERTISE = ["Robotic Knee Replacement", "Robotic Hip Replacement", "Joint Replacement Surgery", "Other Orthopaedic Care"];

export const Doctor = () => (
  <section data-testid="doctor-section" className="relative overflow-hidden bg-white text-[#05080B]">
    <div className="mx-auto max-w-[1600px] px-5 pt-28 sm:px-10 lg:pt-40">
      <Eyebrow n="04" tone="light">The Doctor</Eyebrow>
      <MaskLines className="display mt-10 whitespace-nowrap text-[17vw] leading-[0.82] lg:text-[15vw]" lines={[<span key="a">Preci<span className="text-[#00B4F0]">/</span>sion</span>]} />
      <MaskLines className="display -mt-[1vw] whitespace-nowrap text-[17vw] leading-[0.82] lg:pl-[22vw] lg:text-[15vw]" lines={[<span key="b" className="text-outline-ink">with care.</span>]} />
    </div>
    <div className="mx-auto mt-20 grid max-w-[1600px] gap-14 px-5 pb-28 sm:px-10 lg:grid-cols-12 lg:pb-40">
      <div className="lg:col-span-4">
        <FadeUp>
          <p className="text-lg leading-relaxed text-[#05080B]/75">
            An orthopaedic surgeon and robotic joint replacement specialist — patients describe accurate diagnosis, transparent advice and the feeling of being genuinely understood.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-px bg-[#05080B]/15">
            {[["[00]+", "Years in practice"], ["[0000]+", "Joint procedures"], ["[MS Ortho]", "Qualification"], ["[Hospital]", "Affiliation"]].map(([v, l]) => (
              <div key={l} className="bg-white p-5" data-testid={`doctor-stat-${l.split(" ")[0].toLowerCase()}`}>
                <dt className="text-2xl font-semibold tracking-tight">{v}</dt>
                <dd className="label mt-2 !text-[11px] text-[#05080B]/60">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="label mt-3 !text-[11px] text-[#05080B]/60">Bracketed figures are placeholders — to be verified.</p>
          <div className="mt-10"><Arrow to="/vidya-jeevan-clinic" tone="light" testid="doctor-cta-practice">Explore my medical practice</Arrow></div>
        </FadeUp>
      </div>
      <div className="lg:col-span-7 lg:col-start-6">
        <MaskImage><Placeholder fig="04" label="Dr. Apurv Mehra in theatre with robotic system — documentary" ratio="aspect-[16/10]" tone="light" /></MaskImage>
        <ul className="mt-10 border-t border-[#05080B]/15">
          {EXPERTISE.map((e, i) => (
            <li key={e} className="group relative flex items-baseline justify-between overflow-hidden border-b border-[#05080B]/15 py-6" data-testid={`expertise-${i}`}>
              <span className="absolute inset-0 origin-left scale-x-0 bg-[#05080B] transition-transform duration-700 [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
              <span className="relative px-2 text-3xl font-medium tracking-tight transition-colors duration-500 group-hover:text-white sm:text-5xl">{e}</span>
              <span className="label relative px-2 text-[#00B4F0]">0{i + 1}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
