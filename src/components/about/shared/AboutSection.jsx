import "./AboutSection.css";

export function RevealHeading({ lines, className, onLoad = false, as: Tag = "h2", testid, id }) {
  return (
    <Tag
      id={id}
      className={className}
      data-testid={testid}
      data-reveal={onLoad ? undefined : ""}
    >
      {lines.map((line, index) => (
        <span key={index} className="about-line-mask">
          <span className="about-line">{line}</span>
        </span>
      ))}
    </Tag>
  );
}

const LogoMark = ({ stroke }) => (
  <svg
    width={96}
    height={96}
    viewBox="0 0 32 32"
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
    className={`about-photo-corner about-photo-corner-${pos}`}
    aria-hidden="true"
  />
);

export const Placeholder = ({
  fig,
  label,
  tone = "dark",
}) => {
  const dark = tone === "dark";
  return (
    <div
      data-testid={`placeholder-fig-${fig}`}
      className={`about-photo ${dark ? "about-photo-dark hatch" : "about-photo-light hatch-light"}`}
    >
      <Corner pos="top-left" />
      <Corner pos="top-right" />
      <Corner pos="bottom-left" />
      <Corner pos="bottom-right" />
      <div className="about-photo-shade" />
      <div className="about-photo-mark">
        <LogoMark stroke={dark ? "#FFFFFF" : "#05080B"} />
      </div>

      <div className="about-photo-content">
        <img
          src="https://cdn.dribbble.com/userupload/49867520/file/499e17685f96ccd824b69809ae10b4d8.jpg"
          alt=""
        />
        <div className="about-photo-caption">[ {label} ]</div>
      </div>
    </div>
  );
};

export function Section({ tone = "dark", className = "", children, testid }) {
  return (
    <section className={`about-section about-tone-${tone} ${className}`} data-testid={testid}>
      <div className="about-container about-section-content">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }) {
  return <p className="label about-eyebrow">{children}</p>;
}

export const Chapter = ({
  label,
  title,
  children,
  fig,
  figLabel,
  imageSrc,
  flip = false,
  cta,
  className,
}) => (
  <Section tone="light" className={className}>
    <div className={`about-chapter${flip ? " about-chapter-reversed" : ""}${fig || imageSrc ? "" : " about-chapter-text-only"}`}>
      {(fig || imageSrc) && (
        <div className="about-chapter-image" data-reveal>
          {imageSrc ? (
            <img className="about-chapter-photo" src={imageSrc} alt="" loading="lazy" />
          ) : (
            <Placeholder fig={fig} label={figLabel} tone="light" />
          )}
        </div>
      )}
      <div className="about-chapter-copy">
        <Eyebrow>{label}</Eyebrow>
        <RevealHeading className="display about-section-heading about-chapter-heading" lines={title} />
        <div className="about-chapter-body about-fade-up" data-reveal>{children}</div>
        {cta && <div className="about-chapter-cta">{cta}</div>}
      </div>
    </div>
  </Section>
);
