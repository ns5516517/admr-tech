"use client";

import { useRef } from "react";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLenis } from "lenis/react";
import { Button, buttonVariants } from "@/components/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const EASE = [0.22, 1, 0.36, 1] as const;

type VerticalItem = {
  slug: string;
  roman: string;
  title: string;
  description: string;
  image: string;
  chips: string[];
  tags: string[];
};

const VERTICALS: VerticalItem[] = [
  {
    slug: "digital-marketing",
    roman: "(I)",
    title: "Digital Marketing",
    description:
      "Performance campaigns, lead generation, awareness and smart retargeting.",
    image: "/images/ecosystem-digital.jpg",
    chips: [
      "Google Ads",
      "Meta",
      "YouTube",
      "LinkedIn",
      "X",
      "Programmatic",
      "OTT",
      "Geofencing",
      "Taboola",
    ],
    tags: ["Performance", "Lead Gen", "Retargeting"],
  },
  {
    slug: "brand-strategy-creatives",
    roman: "(II)",
    title: "Brand Strategy & Creatives",
    description:
      "Powerful brand stories through strategic thinking and compelling creative.",
    image: "/images/who-we-are-pdf.jpg",
    chips: [
      "Brand Identity",
      "Visual Systems",
      "Storytelling",
      "Art Direction",
      "Campaign Films",
      "Copywriting",
    ],
    tags: ["Positioning", "Design", "Films"],
  },
  {
    slug: "media-planning-buying",
    roman: "(III)",
    title: "Media Planning & Buying",
    description:
      "Planning and negotiation across TV, print, radio, outdoor, digital and cinema.",
    image: "/images/ecosystem-media-pdf.jpg",
    chips: [
      "Television",
      "Print",
      "Radio",
      "OOH & Hoardings",
      "Transit",
      "Cinema",
      "Programmatic",
    ],
    tags: ["TV & Print", "OOH", "Cinema"],
  },
  {
    slug: "public-relations",
    roman: "(IV)",
    title: "Public Relations",
    description:
      "Press coverage, reputation building, media relations and brand communication.",
    image: "/images/ecosystem-pr-pdf.jpg",
    chips: [
      "Press Releases",
      "Media Relations",
      "Corporate PR",
      "Crisis Comms",
      "ORM",
      "Thought Leadership",
    ],
    tags: ["Media Coverage", "Corporate PR", "ORM"],
  },
  {
    slug: "celebrity-influencer",
    roman: "(V)",
    title: "Celebrity & Influencer",
    description:
      "Connecting brands with creators and celebrities through endorsements and partnerships.",
    image: "/images/ecosystem-celebrity-pdf.jpg",
    chips: [
      "Creators",
      "Celebrities",
      "Reels & Shorts",
      "Endorsements",
      "UGC Campaigns",
      "Talent Mgmt",
    ],
    tags: ["Creators", "Endorsements", "Content"],
  },
  {
    slug: "event-management",
    roman: "(VI)",
    title: "Event Management",
    description:
      "Conceptualising, planning and executing events that leave a lasting brand impact.",
    image: "/images/ecosystem-event-pdf.jpg",
    chips: [
      "Product Launches",
      "Corporate Events",
      "Exhibitions",
      "Activations",
      "Conferences",
      "Stage Design",
    ],
    tags: ["Launches", "Activations", "Exhibitions"],
  },
];

function VerticalCard({ vertical }: { vertical: VerticalItem }) {
  return (
    <Card className="group flex h-full flex-col gap-0 overflow-hidden rounded-[22px] border border-border/70 bg-card py-0 shadow-none ring-0 transition-colors duration-300 hover:border-primary/40 sm:rounded-3xl">
      {/* Flush media header: normal image at rest, chips fade in on card hover */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-accent/55">
        <Image
          src={vertical.image}
          alt={vertical.title}
          fill
          sizes="(max-width: 768px) 84vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-all duration-300 ease-out group-hover:scale-105 group-hover:opacity-0"
        />

        <div className="pointer-events-none absolute inset-0 flex flex-wrap content-center items-center justify-center gap-2 p-5 opacity-0 transition-opacity duration-300 ease-out group-hover:pointer-events-auto group-hover:opacity-100 sm:p-6">
          {vertical.chips.map((chip) => (
            <button
              key={chip}
              type="button"
              className="cursor-pointer rounded-full border border-border/70 bg-card px-3.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:border-primary focus-visible:bg-primary focus-visible:text-primary-foreground focus-visible:outline-none"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Spacious card body */}
      <CardContent className="flex flex-1 flex-col justify-between gap-6 px-6 pt-5 pb-6 sm:px-7 sm:pt-6 sm:pb-7">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-display text-[12px] font-semibold text-primary">
              {vertical.roman}
            </span>
            <Link
              href={`/verticals/${vertical.slug}` as Route}
              aria-label={`Learn more about ${vertical.title}`}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border/70 bg-transparent text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </div>

          <h3 className="font-display text-[19px] leading-snug font-semibold tracking-tight text-foreground sm:text-[21px]">
            {vertical.title}
          </h3>
          <p className="text-[13px] leading-[1.55] text-muted-foreground sm:text-[13.5px]">
            {vertical.description}
          </p>
        </div>

        <div className="hidden flex-wrap gap-2 pt-1 sm:flex">
          {vertical.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="h-auto rounded-full border-border/70 bg-secondary/45 px-3.5 py-1.5 text-[11px] font-medium text-muted-foreground"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function MobileVerticalCard({
  vertical,
  number,
}: {
  vertical: VerticalItem;
  number: number;
}) {
  return (
    <Card className="flex h-full flex-col gap-0 overflow-hidden rounded-[22px] border border-border/70 bg-card py-0 shadow-none ring-0">
      {/* Top bar: service number (1–6) + title above the image */}
      <div className="flex items-baseline gap-2.5 border-b border-border/60 px-5 py-3.5">
        <span className="shrink-0 font-display text-[14px] font-bold text-primary tabular-nums">
          {number}
        </span>
        <h3 className="font-display text-[15.5px] leading-snug font-semibold tracking-[-0.015em] text-foreground">
          {vertical.title}
        </h3>
      </div>

      {/* Image */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-accent/55">
        <Image
          src={vertical.image}
          alt={vertical.title}
          fill
          sizes="92vw"
          className="object-cover"
        />
      </div>

      {/* Description + Hairline-styled Next.js Link */}
      <CardContent className="flex flex-col items-start gap-4 px-5 pt-4 pb-5">
        <p className="text-[13.5px] leading-[1.6] text-muted-foreground">
          {vertical.description}
        </p>

        <Link
          href={`/verticals/${vertical.slug}` as Route}
          className={buttonVariants({
            variant: "primary",
            size: "md",
            className: "h-9 gap-1.5 px-4 text-[12.5px] font-semibold",
          })}
        >
          Read More
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </CardContent>
    </Card>
  );
}

function MobileStackedCard({
  vertical,
  index,
  total,
  progress,
}: {
  vertical: VerticalItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = total > 1 ? index / (total - 1) : 0;
  const targetScale = 1 - (total - 1 - index) * 0.02;
  const scale = useTransform(progress, [start * 0.85, 1], [1, targetScale]);

  return (
    <div
      style={{
        top: `calc(5.25rem + ${index * 12}px)`,
        zIndex: index + 1,
      }}
      className="sticky"
    >
      <motion.div
        style={{ scale }}
        className="origin-top will-change-transform"
      >
        <MobileVerticalCard vertical={vertical} number={index + 1} />
      </motion.div>
    </div>
  );
}

export function EcosystemSection() {
  const mobileStackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mobileStackRef,
    offset: ["start 100px", "end end"],
  });
  const lenis = useLenis();

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el instanceof HTMLElement) {
      if (lenis) {
        lenis.scrollTo(el, { offset: -68, duration: 1.1 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="ecosystem"
      className="overflow-x-clip bg-secondary/60 py-14 text-foreground sm:py-18 lg:py-22"
    >
      <div className="container mx-auto px-2.5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between lg:mb-12"
        >
          <div className="space-y-3">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
              (02) Our Ecosystem
            </p>
            <h2 className="font-display text-[2.25rem] leading-[1.03] font-semibold tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.5rem]">
              Six verticals.
              <br />
              One{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-primary">
                vision.
              </span>
            </h2>
          </div>

          <div className="max-w-xs space-y-3.5 lg:max-w-sm">
            <p className="text-[13.5px] leading-relaxed text-muted-foreground sm:text-sm">
              A connected marketing ecosystem built to grow visibility,
              credibility and measurable business results.
            </p>
            <div className="hidden md:block">
              <Button
                variant="outline"
                size="md"
                className="h-9.5 border border-border/80 bg-card px-5 text-[12.5px] font-medium shadow-none hover:border-primary/50 hover:bg-card"
                trailingIcon={<ArrowRight className="size-3.5" />}
                onClick={() => scrollTo("#contact")}
              >
                View all services
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Mobile sticky stacked deck */}
        <div
          ref={mobileStackRef}
          className="flex flex-col gap-5 md:hidden"
        >
          {VERTICALS.map((vertical, idx) => (
            <MobileStackedCard
              key={vertical.title}
              vertical={vertical}
              index={idx}
              total={VERTICALS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        {/* Tablet & Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {VERTICALS.map((vertical, idx) => (
            <motion.div
              key={vertical.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE }}
            >
              <VerticalCard vertical={vertical} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
