import { HeroSection as ClinicHeroSection } from "../components/my-work/clinic/HeroSection/HeroSection";
import { VisionSection as ClinicVisionSection } from "../components/my-work/clinic/VisionSection/VisionSection";
import { RoboticReplacementSection } from "../components/my-work/clinic/RoboticReplacementSection/RoboticReplacementSection";
import { TreatmentsSection } from "../components/my-work/clinic/TreatmentsSection/TreatmentsSection";
import { AppointmentInfoSection } from "../components/my-work/clinic/AppointmentInfoSection/AppointmentInfoSection";
import { PatientTestimonialsSection } from "../components/my-work/clinic/PatientTestimonialsSection/PatientTestimonialsSection";
import { AppointmentCtaSection } from "../components/my-work/clinic/AppointmentCtaSection/AppointmentCtaSection";

import { HeroSection as CoreBTRHeroSection } from "../components/my-work/corebtr/HeroSection/HeroSection";
import { EducationalPhilosophySection } from "../components/my-work/corebtr/EducationalPhilosophySection/EducationalPhilosophySection";
import { EducatorsSection } from "../components/my-work/corebtr/EducatorsSection/EducatorsSection";
import { AssociationSection as CoreBTRAssociationSection } from "../components/my-work/corebtr/AssociationSection/AssociationSection";
import { VisionSection as CoreBTRVisionSection } from "../components/my-work/corebtr/VisionSection/VisionSection";
import { OfficialWebsiteSection as CoreBTROfficialWebsiteSection } from "../components/my-work/corebtr/OfficialWebsiteSection/OfficialWebsiteSection";

import { HeroSection as EConceptualHeroSection } from "../components/my-work/econceptual/HeroSection/HeroSection";
import { VisionSection as EConceptualVisionSection } from "../components/my-work/econceptual/VisionSection/VisionSection";
import { OriginSection as EConceptualOriginSection } from "../components/my-work/econceptual/OriginSection/OriginSection";
import { EducationPurposeSection } from "../components/my-work/econceptual/EducationPurposeSection/EducationPurposeSection";
import { AcademiesSection } from "../components/my-work/econceptual/AcademiesSection/AcademiesSection";
import { OfficialWebsiteSection as EConceptualOfficialWebsiteSection } from "../components/my-work/econceptual/OfficialWebsiteSection/OfficialWebsiteSection";

import { HeroSection as ExperienceCentreHeroSection } from "../components/my-work/experience-centre/HeroSection/HeroSection";
import { VisionSection as ExperienceCentreVisionSection } from "../components/my-work/experience-centre/VisionSection/VisionSection";
import { ContributionSection } from "../components/my-work/experience-centre/ContributionSection/ContributionSection";
import { ArunMehraInfluenceSection } from "../components/my-work/experience-centre/ArunMehraInfluenceSection/ArunMehraInfluenceSection";
import { PhilosophySection } from "../components/my-work/experience-centre/PhilosophySection/PhilosophySection";
import { PhotoGallerySection } from "../components/my-work/experience-centre/PhotoGallerySection/PhotoGallerySection";
import { OfficialWebsiteSection as ExperienceCentreOfficialWebsiteSection } from "../components/my-work/experience-centre/OfficialWebsiteSection/OfficialWebsiteSection";

import { HeroSection as OddHeroSection } from "../components/my-work/odd/HeroSection/HeroSection";
import { OriginSection as OddOriginSection } from "../components/my-work/odd/OriginSection/OriginSection";
import { ImpactSection } from "../components/my-work/odd/ImpactSection/ImpactSection";
import { MemoriesSection } from "../components/my-work/odd/MemoriesSection/MemoriesSection";
import { TestimonialsSection } from "../components/my-work/odd/TestimonialsSection/TestimonialsSection";
import { ClosingStatementSection } from "../components/my-work/odd/ClosingStatementSection/ClosingStatementSection";

import { HeroSection as PharmacologyHeroSection } from "../components/my-work/pharmacology/HeroSection/HeroSection";
import { PlatformOverviewSection } from "../components/my-work/pharmacology/PlatformOverviewSection/PlatformOverviewSection";
import { AssociationSection as PharmacologyAssociationSection } from "../components/my-work/pharmacology/AssociationSection/AssociationSection";
import { OfficialWebsiteSection as PharmacologyOfficialWebsiteSection } from "../components/my-work/pharmacology/OfficialWebsiteSection/OfficialWebsiteSection";

export function Clinic() {
  return (
    <div data-testid="clinic-page">
      <ClinicHeroSection />
      <ClinicVisionSection />
      <RoboticReplacementSection />
      <TreatmentsSection />
      <AppointmentInfoSection />
      <PatientTestimonialsSection />
      <AppointmentCtaSection />
    </div>
  );
}

export function CoreBTR() {
  return (
    <div data-testid="corebtr-page">
      <CoreBTRHeroSection />
      <EducationalPhilosophySection />
      <EducatorsSection />
      <CoreBTRAssociationSection />
      <CoreBTRVisionSection />
      <CoreBTROfficialWebsiteSection />
    </div>
  );
}

export function EConceptual() {
  return (
    <div data-testid="econceptual-page">
      <EConceptualHeroSection />
      <EConceptualVisionSection />
      <EConceptualOriginSection />
      <EducationPurposeSection />
      <AcademiesSection />
      <EConceptualOfficialWebsiteSection />
    </div>
  );
}

export function ExperienceCentre() {
  return (
    <div data-testid="experience-page">
      <ExperienceCentreHeroSection />
      <ExperienceCentreVisionSection />
      <ContributionSection />
      <ArunMehraInfluenceSection />
      <PhilosophySection />
      <PhotoGallerySection />
      <ExperienceCentreOfficialWebsiteSection />
    </div>
  );
}

export function Odd() {
  return (
    <div data-testid="odd-page">
      <OddHeroSection />
      <OddOriginSection />
      <ImpactSection />
      <MemoriesSection />
      <TestimonialsSection />
      <ClosingStatementSection />
    </div>
  );
}

export function Pharmacology() {
  return (
    <div data-testid="pharmacology-page">
      <PharmacologyHeroSection />
      <PlatformOverviewSection />
      <PharmacologyAssociationSection />
      <PharmacologyOfficialWebsiteSection />
    </div>
  );
}
