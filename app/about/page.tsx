import type { Metadata } from "next";
import { AboutBentoGrid } from "@/components/about/about-bento-grid";
import { AboutHero } from "@/components/about/about-hero";
// import { AboutMarquee } from "@/components/about/about-marquee";
import { AboutTeamSection } from "@/components/about/about-team-section";
import { CtaSection } from "@/components/homepage/cta-section";
import { MarqueeBand } from "@/components/homepage/marquee-band";
import { VerticalsMetricsSection } from "@/components/verticals/verticals-metrics-section";

export const metadata: Metadata = {
  title: "About Us — ADMR Technologies",
  description:
    "Meet ADMR Technologies — six integrated marketing verticals under one accountable team, a unit of Monarch India.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      {/* <AboutMarquee /> */}
      <MarqueeBand />
      <AboutBentoGrid />
      <VerticalsMetricsSection />
      <AboutTeamSection />
      <CtaSection />
    </>
  );
}
