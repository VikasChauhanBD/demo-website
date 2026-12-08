import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import logo from "../../../assets/images/logo.png";
import { NAV, VENTURES } from "../../../data/projects";
import "./Navbar.css";

const EASE = [0.16, 1, 0.3, 1];

const itemCls = ({ isActive }) =>
  `label !text-[12px] relative py-2 transition-colors duration-300 hover:text-white ${isActive ? "text-white" : "text-white/70"}`;

const ActiveDot = ({ on }) =>
  on ? (
    <motion.span
      layoutId="nav-dot"
      className="absolute -bottom-1 left-0 h-[2px] w-full bg-[#00B4F0]"
    />
  ) : null;

const WorkPanel = ({ onClose }) => (
  <motion.div
    initial={{ clipPath: "inset(0 0 100% 0)" }}
    animate={{ clipPath: "inset(0 0 0% 0)" }}
    exit={{ clipPath: "inset(0 0 100% 0)" }}
    transition={{ duration: 0.6, ease: EASE }}
    className="absolute left-0 right-0 top-full border-b border-white/10 bg-[#05080B]"
    data-testid="nav-work-panel"
  >
    <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-8 px-10 py-12">
      <div className="col-span-4">
        <p className="label text-[#00B4F0]">My Work / Index</p>
        <p className="display mt-6 text-5xl">
          Six expressions.
          <br />
          <span className="text-white/50">One purpose.</span>
        </p>
      </div>
      <ul className="col-span-8 grid grid-cols-2 border-t border-white/10">
        {VENTURES.map((v) => (
          <li key={v.slug} className="border-b border-white/10 odd:border-r">
            <Link
              to={v.to}
              onClick={onClose}
              data-testid={`nav-work-${v.slug}`}
              className="group flex items-baseline gap-5 px-6 py-5 transition-colors duration-300 hover:bg-[#0E1A24]"
            >
              <span className="label text-[#00B4F0]">{v.n}</span>
              <span className="text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                {v.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const MobileMenu = ({ onClose }) => (
  <motion.div
    initial={{ clipPath: "circle(0% at 92% 4%)" }}
    animate={{ clipPath: "circle(150% at 92% 4%)" }}
    exit={{ clipPath: "circle(0% at 92% 4%)" }}
    transition={{ duration: 0.7, ease: EASE }}
    className="fixed inset-0 z-[70] overflow-y-auto bg-[#05080B] px-6 pb-12 pt-24 lg:hidden"
    data-testid="mobile-menu"
  >
    <nav className="flex flex-col">
      {NAV.filter((n) => !n.work).map((n, i) => (
        <NavLink
          key={n.to}
          to={n.to}
          end
          onClick={onClose}
          data-testid={`mobile-nav-${n.label.toLowerCase()}`}
          className={({ isActive }) =>
            `display border-b border-white/10 py-3 text-5xl ${isActive ? "text-[#00B4F0]" : "text-white"}`
          }
        >
          <span className="label mr-4 align-middle !text-[11px] text-white/50">
            0{i + 1}
          </span>
          {n.label}
        </NavLink>
      ))}
    </nav>
    <p className="label mt-10 text-[#00B4F0]">My Work</p>
    <div className="mt-3 flex flex-col">
      {VENTURES.map((v) => (
        <Link
          key={v.slug}
          to={v.to}
          onClick={onClose}
          data-testid={`mobile-work-${v.slug}`}
          className="flex items-baseline gap-4 border-b border-white/10 py-4 text-xl"
        >
          <span className="label !text-[11px] text-white/50">{v.n}</span>
          {v.name}
        </Link>
      ))}
    </div>
  </motion.div>
);

export const Navbar = () => {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [work, setWork] = useState(false);
  const [mobile, setMobile] = useState(false);
  const inWork = VENTURES.some((v) => v.to === pathname);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !work);
    setSolid(y > 40);
  });

  useEffect(() => {
    setWork(false);
    setMobile(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
        onMouseLeave={() => setWork(false)}
        className={`fixed inset-x-0 top-0 z-[80] text-white transition-colors duration-500 ${solid || work ? "bg-[#05080B]/95 border-b border-white/10" : "bg-transparent"}`}
        data-testid="site-header"
      >
        <div className="navbar-container">
          <Link
            to="/"
            data-testid="nav-logo"
            aria-label="Apurv Mehra home"
            className="flex items-center gap-3"
          >
            <img src={logo} alt="" width={253} height={278} className="h-auto w-14" />
          </Link>
          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) =>
              n.work ? (
                <button
                  key="work"
                  onMouseEnter={() => setWork(true)}
                  onClick={() => setWork((w) => !w)}
                  data-testid="nav-my-work"
                  className={`label !text-[12px] relative flex items-center gap-2 py-2 hover:text-white ${work || inWork ? "text-white" : "text-white/70"}`}
                >
                  My Work <ActiveDot on={inWork} />
                </button>
              ) : (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end
                  className={itemCls}
                  data-testid={`nav-${n.label.toLowerCase()}`}
                  onMouseEnter={() => setWork(false)}
                >
                  {({ isActive }) => (
                    <>
                      {n.label}
                      <ActiveDot on={isActive} />
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>
          <Link
            to="/contact"
            data-testid="nav-book-cta"
            className="hidden bg-[#00B4F0] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#05080B] transition-colors duration-300 hover:bg-white lg:block"
          >
            Book a consult
          </Link>
          <button
            onClick={() => setMobile((m) => !m)}
            data-testid="mobile-menu-toggle"
            aria-label="Menu"
            className="relative z-[90] flex h-11 w-11 flex-col items-center justify-center gap-[6px] lg:hidden"
          >
            <span
              className={`block h-[2px] w-7 bg-white transition-transform duration-500 ${mobile ? "translate-y-[4px] rotate-45" : ""}`}
            />
            <span
              className={`block h-[2px] w-7 bg-[#00B4F0] transition-transform duration-500 ${mobile ? "-translate-y-[4px] -rotate-45" : ""}`}
            />
          </button>
        </div>
        <AnimatePresence>
          {work && <WorkPanel onClose={() => setWork(false)} />}
        </AnimatePresence>
      </motion.header>
      <AnimatePresence>
        {mobile && <MobileMenu onClose={() => setMobile(false)} />}
      </AnimatePresence>
    </>
  );
};
