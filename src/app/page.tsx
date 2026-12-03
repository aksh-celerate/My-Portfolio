import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhoAmISection } from "@/components/sections/NarrativeIntroSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ExperienceTimelineSection } from "@/components/sections/ExperienceTimelineSection";
import { CarPlayArsenalSection } from "@/components/sections/CarPlayArsenalSection";
import { TrackRecordSection } from "@/components/sections/TrackRecordSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <WhoAmISection />
        <WorkSection />
        <ExperienceTimelineSection />
        <CarPlayArsenalSection />
        <TrackRecordSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
