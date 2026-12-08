import { AboutHero } from "../components/about/hero/AboutHero";
import { AboutProfile } from "../components/about/profile/AboutProfile";
import { AboutTimeline } from "../components/about/timeline/AboutTimeline";
import { AboutAchievements } from "../components/about/achievements/AboutAchievements";
import { AboutSpecialisation } from "../components/about/specialisation/AboutSpecialisation";
import { AboutPhilosophy } from "../components/about/philosophy/AboutPhilosophy";
import { AboutGallery } from "../components/about/gallery/AboutGallery";

export default function About() {
  return (
    <div data-testid="about-page">
      <AboutHero />
      <AboutProfile />
      <AboutTimeline />
      <AboutAchievements />
      <AboutSpecialisation />
      <AboutPhilosophy />
      <AboutGallery />
    </div>
  );
}
