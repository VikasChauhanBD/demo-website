import { Link } from "react-router-dom";
import { NAV, SOCIALS, VENTURES } from "../../../data/projects";
import { motion, useReducedMotion } from "framer-motion";
import "./Footer.css";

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

const Col = ({ title, children }) => (
  <div>
    <p className="label mb-5 text-[#00B4F0]">{title}</p>
    <ul className="space-y-3 text-[15px] text-white/80">{children}</ul>
  </div>
);

const FooterName = () => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className="footer-name-mask"
      aria-hidden="true"
      initial={reducedMotion ? false : "hidden"}
      whileInView={reducedMotion ? undefined : "show"}
      viewport={VIEW}
    >
      <motion.p
        className="display footer-name"
        variants={{ hidden: { x: "-100%" }, show: { x: "0%" } }}
        transition={{ duration: 1.2, ease: EASE }}
      >
        APURV MEHRA
      </motion.p>
    </motion.div>
  );
};

export const Footer = () => (
  <footer className="site-footer" data-testid="site-footer">
    <div className="axis-grad h-[3px] w-full" />
    <div className="mx-auto max-w-[1600px] px-5 pt-24 sm:px-10 lg:pt-36">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="label text-white/60">Fin — The next chapter</p>
          <MaskLines
            as="h2"
            className="display mt-6 text-[13vw] sm:text-[10vw] lg:text-[7.4vw]"
            lines={[
              "Healing.",
              "Teaching.",
              <span key="p" className="text-axis">
                Possibility.
              </span>,
            ]}
          />
        </div>
      </div>

      <div className="mt-24 grid grid-cols-2 gap-10 border-t border-white/10 pt-12 md:grid-cols-4">
        <Col title="Index">
          {NAV.filter((n) => !n.work).map((n) => (
            <li key={n.to}>
              <Link
                to={n.to}
                className="link-sweep"
                data-testid={`footer-nav-${n.label.toLowerCase()}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </Col>
        <Col title="My Work">
          {VENTURES.map((v) => (
            <li key={v.slug}>
              <Link
                to={v.to}
                className="link-sweep"
                data-testid={`footer-work-${v.slug}`}
              >
                {v.name}
              </Link>
            </li>
          ))}
        </Col>
        <Col title="Elsewhere">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                className="link-sweep"
                data-testid={`footer-social-${s.label.split(" ")[0].toLowerCase()}`}
              >
                {s.label} <span className="text-white/50">[link pending]</span>
              </a>
            </li>
          ))}
        </Col>
        <Col title="Contact">
          <li data-testid="footer-email">[email@drapurv.com]</li>
          <li data-testid="footer-phone">[+91 00000 00000]</li>
          <li data-testid="footer-address">[Clinic address, City]</li>
        </Col>
      </div>
    </div>

    <FooterName />
    <div className="mx-auto flex max-w-[1600px] flex-col gap-3 border-t border-white/10 px-5 py-6 text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-10">
      <span className="flex items-center gap-3 label !text-[11px]">
        <LogoMark size={18} /> © {new Date().getFullYear()} Dr. Apurv Mehra
      </span>
      <span className="label !text-[11px]">
        drapurv.com — Built with discipline
      </span>
    </div>
  </footer>
);
