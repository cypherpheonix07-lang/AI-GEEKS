"use client";

import dynamic from "next/dynamic";
import { SectionBoundary } from "@/components/SectionBoundary";
import { HeroSection } from "@/components/motion/HeroSection";
import { StaticHero } from "@/components/motion/StaticHero";
import { PartnersMarquee } from "@/components/PartnersMarquee";
import { SponsorsSection } from "@/components/SponsorsSection";
import { CommunityHackathonBridge } from "@/components/CommunityHackathonBridge";
import type { ArchivePhoto } from "@/lib/schemas";

const BracketsField = dynamic(() =>
  import("./BracketsField").then((m) => ({ default: m.BracketsField })),
);
const ReadySection = dynamic(() =>
  import("./ReadySection").then((m) => ({ default: m.ReadySection })),
);
const ExpectShowcase = dynamic(() =>
  import("./ExpectShowcase").then((m) => ({ default: m.ExpectShowcase })),
);
const VenueReveal = dynamic(() =>
  import("./VenueReveal").then((m) => ({ default: m.VenueReveal })),
);
const MoodSection = dynamic(() =>
  import("./MoodSection").then((m) => ({ default: m.MoodSection })),
);
const ShowMoodSection = dynamic(() =>
  import("./ShowMoodSection").then((m) => ({ default: m.ShowMoodSection })),
);
const SeeYouThereSection = dynamic(() =>
  import("./SeeYouThereSection").then((m) => ({ default: m.SeeYouThereSection })),
);
const MascotShowcaseSection = dynamic(() =>
  import("@/components/mascot/MascotShowcaseSection").then((m) => ({
    default: m.MascotShowcaseSection,
  })),
);

export function HomeBody({
  brandShapes,
  archivePhotos,
}: {
  brandShapes: string[];
  archivePhotos: ArchivePhoto[];
}) {
  return (
    <>
      <BracketsField />

      <div className="relative z-10">
        <div data-scroll-cue-section>
          <SectionBoundary label="hero" fallback={<StaticHero />}>
            <HeroSection photos={archivePhotos} />
          </SectionBoundary>
        </div>

        <div data-scroll-cue-section>
          <ReadySection />
        </div>

        <div data-scroll-cue-section>
          <ExpectShowcase />
        </div>

        <div data-scroll-cue-section>
          <VenueReveal brandShapes={brandShapes} />
        </div>

        <div data-scroll-cue-section>
          <MoodSection />
        </div>

        <div data-scroll-cue-section>
          <ShowMoodSection />
        </div>

        <div data-scroll-cue-section>
          <MascotShowcaseSection />
        </div>

        <div data-scroll-cue-section>
          <CommunityHackathonBridge />
        </div>

        <SponsorsSection />

        <PartnersMarquee />

        <div data-scroll-cue-section>
          <SeeYouThereSection />
        </div>
      </div>
    </>
  );
}
