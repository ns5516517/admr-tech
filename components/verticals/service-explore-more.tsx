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
import { PixelReveal, type PixelCorner } from "@/components/pixel-reveal";
import type { Vertical } from "@/lib/verticals";

const EASE = [0.22, 1, 0.36, 1] as const;

const CORNERS: { corner: PixelCorner; waveOrigin: PixelCorner }[] = [
  { corner: "bottom-right", waveOrigin: "top-left" },
  { corner: "bottom-left", waveOrigin: "top-right" },
  { corner: "top-right", waveOrigin: "bottom-left" },
  { corner: "top-left", waveOrigin: "bottom-right" },
];

function ExploreCard({ item, idx }: { item: Vertical; idx: number }) {
  return (
    <Link
      href={`/verticals/${item.slug}` as Route}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-[border-color,box-shadow] duration-300 hover:border-primary/45 hover:shadow-[0_14px_32px_-22px_color-mix(in_oklch,var(--foreground)_22%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <PixelReveal
        cellSize={40}
        corner={CORNERS[idx % CORNERS.length].corner}
        waveOrigin={CORNERS[idx % CORNERS.length].waveOrigin}
        maskClassName="bg-card"
        duration={480}
        stagger={360}
        amount={0.25}
        className="bg-secondary"
      >
        <div className="relative aspect-4/3 w-full overflow-hidden">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(min-width: 1024px) 20vw, (min-width: 640px) 48vw, 100vw"
            className="object-cover object-center transition-[filter,scale] duration-500 group-hover:scale-[1.06]"
          />
        </div>
      </PixelReveal>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[10.5px] font-semibold tracking-[0.12em] text-primary">
            {item.roman}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-3.5 shrink-0 text-muted-foreground transition-[translate,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
          />
        </div>
        <h3 className="font-display text-[14.5px] leading-snug font-semibold tracking-[-0.015em] text-foreground transition-colors group-hover:text-primary">
          {item.title}
        </h3>
      </div>
    </Link>
  );
}

function MobileStackedExploreCard({
  item,
  index,
  total,
  progress,
}: {
  item: Vertical;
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
        <ExploreCard item={item} idx={index} />
      </motion.div>
    </div>
  );
}

export function ServiceExploreMore({ others }: { others: Vertical[] }) {
  const mobileStackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mobileStackRef,
    offset: ["start 100px", "end end"],
  });

  return (
    <section
      aria-labelledby="explore-more-heading"
      className="bg-secondary/55 py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        <div className="mb-[clamp(1.5rem,3vw,2.25rem)] flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
              Explore More
            </p>
            <h2
              id="explore-more-heading"
              className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.06] font-semibold tracking-[-0.03em]"
            >
              Our other{" "}
              <span className="font-serif text-[1.06em] font-normal italic text-primary">
                verticals.
              </span>
            </h2>
          </div>

          <Link
            href="/verticals"
            className="dark inline-flex h-9 w-fit shrink-0 items-center gap-1.5 rounded-full bg-background px-4 text-[12px] font-semibold text-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            All verticals
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile sticky stacked cards */}
        <div ref={mobileStackRef} className="flex flex-col gap-5 sm:hidden">
          {others.map((item, idx) => (
            <MobileStackedExploreCard
              key={item.slug}
              item={item}
              index={idx}
              total={others.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        {/* Tablet & desktop grid */}
        <div className="hidden sm:grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {others.map((item, idx) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE }}
            >
              <ExploreCard item={item} idx={idx} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
