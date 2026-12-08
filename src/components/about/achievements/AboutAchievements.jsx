import { Eyebrow, FadeUp, Section } from "../shared/AboutSection";
import "./AboutAchievements.css";

const ACHIEVEMENTS = [
  ["[Award / Honour]", "[Awarding body, year]"],
  ["[Publication / Book]", "[Publisher, year]"],
  ["[Speaking]", "[Conference or institution, year]"],
  ["[Academic role]", "[Institution, year]"],
];

export function AboutAchievements() {
  return (
    <Section tone="slate" testid="about-achievements">
      <div className="about-achievements-layout">
        <div>
          <Eyebrow>Achievements</Eyebrow>
          <p className="about-achievements-note">
            Only verified achievements will be listed. Bracketed items are placeholders.
          </p>
        </div>

        <ul className="about-achievements-list">
          {ACHIEVEMENTS.map(([title, description], index) => (
            <li key={title}>
              <FadeUp className="about-achievement" delay={index * 0.05}>
                <span className="label about-achievement-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="about-achievement-title">{title}</span>
                <span className="about-achievement-description">{description}</span>
              </FadeUp>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
