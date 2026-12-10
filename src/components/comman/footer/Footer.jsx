import { useRef } from "react";
import { useInView } from "framer-motion";
import { Link } from "react-router-dom";
import logo from "../../../assets/images/logo.png";
import { NAV, SOCIALS, VENTURES } from "../../../data/projects";
import "./Footer.css";

const INDEX_LINKS = NAV.filter(({ work }) => !work);
const REVEAL_OPTIONS = { once: true, amount: 0.15 };

function FooterColumn({ title, children }) {
  return (
    <div>
      <h3 className="label footer-column-title">{title}</h3>
      <ul className="footer-column-list">{children}</ul>
    </div>
  );
}

export function Footer() {
  const headingRef = useRef(null);
  const signatureRef = useRef(null);
  const headingVisible = useInView(headingRef, REVEAL_OPTIONS);
  const signatureVisible = useInView(signatureRef, REVEAL_OPTIONS);

  return (
    <footer className="site-footer" data-testid="site-footer">
      <div className="footer-container">
        <p className="label footer-eyebrow">— The next chapter</p>
        <div className="footer-intro">
          <h2
            ref={headingRef}
            className="display footer-heading"
            data-visible={headingVisible}
          >
            <span className="footer-heading-mask">
              <span>Healing.</span>
            </span>
            <span className="footer-heading-mask">
              <span>Teaching.</span>
            </span>
            <span className="footer-heading-mask">
              <span className="text-axis">Possibility.</span>
            </span>
          </h2>

          <div className="footer-conversation">
            <p className="footer-conversation-copy">
              Whether you’re a patient, a student or a collaborator — every
              conversation starts with listening.
            </p>
            <Link className="footer-conversation-link" to="/contact">
              <span>Start a conversation</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="footer-columns">
          <FooterColumn title="Index">
            {INDEX_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="link-sweep"
                  data-testid={`footer-nav-${label.toLowerCase()}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </FooterColumn>
          <FooterColumn title="My Work">
            {VENTURES.map(({ slug, to, name }) => (
              <li key={slug}>
                <Link
                  to={to}
                  className="link-sweep"
                  data-testid={`footer-work-${slug}`}
                >
                  {name}
                </Link>
              </li>
            ))}
          </FooterColumn>
          <FooterColumn title="Social Links">
            {SOCIALS.map(({ href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  className="link-sweep"
                  data-testid={`footer-social-${label.split(" ")[0].toLowerCase()}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </FooterColumn>
          <FooterColumn title="Contact">
            <li data-testid="footer-email">
              <a className="link-sweep" href="mailto:drapurv@gmail.com">
                drapurv@gmail.com
              </a>
            </li>
            <li data-testid="footer-phone">
              <a className="link-sweep" href="tel:+918800222014">
                +91-88002 22014
              </a>
            </li>
            <li data-testid="footer-address">
              28 Vigyan Vihar, Surajmal Vihar, Adjacent to Yamuna Sports Complex
              Gate No.2, Delhi – 110092
            </li>
          </FooterColumn>
        </div>
      </div>

      <div
        ref={signatureRef}
        className="footer-name-mask"
        data-visible={signatureVisible}
        aria-hidden="true"
      >
        <p className="display footer-name">APURV MEHRA</p>
      </div>

      <div className="footer-bottom">
        <span className="label footer-copyright">
          <img
            className="footer-logo"
            src={logo}
            alt=""
            width={253}
            height={278}
            loading="lazy"
          />
          © {new Date().getFullYear()} Dr. Apurv Mehra
        </span>
        <span className="label footer-credit">
          drapurv.com — Built with discipline
        </span>
      </div>
    </footer>
  );
}
