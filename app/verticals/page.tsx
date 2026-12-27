import type { Metadata } from "next";
import { MarqueeBand } from "@/components/homepage/marquee-band";
import { VerticalsHero } from "@/components/verticals/verticals-hero";
import { VerticalsMetricsSection } from "@/components/verticals/verticals-metrics-section";
import { VerticalsProcessSection } from "@/components/verticals/verticals-process-section";
import { VerticalsStackList } from "@/components/verticals/verticals-stack-list";

export const metadata: Metadata = {
  title: "Verticals — ADMR Technologies",
  description:
    "Explore ADMR Technologies' six integrated verticals: Digital Marketing, Brand Strategy & Creatives, Media Planning & Buying, Public Relations, Celebrity & Influencer, and Event Management.",
};

export default function VerticalsPage() {
  return (
    <>
      <VerticalsHero />
      <VerticalsStackList />
      <MarqueeBand />
      <VerticalsProcessSection />
      <VerticalsMetricsSection />
    </>
  );
}
