import type { Metadata } from "next";
import { AboutMarquee, type MarqueePhrase } from "@/components/about/about-marquee";
import { VerticalsHero } from "@/components/verticals/verticals-hero";
import { VerticalsMetricsSection } from "@/components/verticals/verticals-metrics-section";
import { VerticalsProcessSection } from "@/components/verticals/verticals-process-section";
import { VerticalsStackList } from "@/components/verticals/verticals-stack-list";

const VERTICALS_MARQUEE_ITEMS: MarqueePhrase[] = [
  { text: "What We Do" },
  { text: "How We Work", outlined: true },
  { text: "What We Deliver" },
  { text: "Our Offerings", outlined: true },
  { text: "Services We Offer" },
  { text: "What We Bring", outlined: true },
  { text: "Our Solutions" },
];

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
      <AboutMarquee variant="card" items={VERTICALS_MARQUEE_ITEMS} />
      <VerticalsProcessSection />
      <VerticalsMetricsSection />
    </>
  );
}
