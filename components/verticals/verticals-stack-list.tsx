"use client";

import { useRef } from "react";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { PixelReveal, type PixelCorner } from "@/components/pixel-reveal";
import { FourPointStarIcon } from "@/components/social-icons";
import { VERTICALS, type Vertical } from "@/lib/verticals";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const CORNERS: { corner: PixelCorner; waveOrigin: PixelCorner }[] = [
  { corner: "bottom-right", waveOrigin: "top-left" },
  { corner: "bottom-left", waveOrigin: "top-right" },
  { corner: "top-right", waveOrigin: "bottom-left" },
  { corner: "top-left", waveOrigin: "bottom-right" },
];

function StackedVerticalCard({
  vertical,
  index,
  total,
  progress,
}: {
  vertical: Vertical;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = total > 1 ? index / (total - 1) : 0;
  const targetScale = 1 - (total - 1 - index) * 0.018;
  const scale = useTransform(progress, [start * 0.85, 1], [1, targetScale]);
  const pattern = CORNERS[index % CORNERS.length];

  return (
    <article
      id={`vertical-${vertical.slug}`}
      style={{
        top: `calc(var(--vertical-stack-base, 5.25rem) + ${index * 12}px)`,
        zIndex: index + 1,
      }}
      className="sticky scroll-mt-24"
    >
      <motion.div
        style={{ scale }}
        className="origin-top will-change-transform"
      >
        <div className="grid grid-cols-1 gap-2 md:grid-cols-[minmax(0,1fr)_3.75rem] md:gap-2.5 lg:grid-cols-[minmax(0,1fr)_4.25rem]">
          {/* Main horizontal list card linking to vertical detail page */}
          <Link
            href={`/verticals/${vertical.slug}` as Route}
            aria-label={`View ${vertical.title} details`}
            className="group/card block overflow-hidden rounded-3xl border border-border/50 bg-card text-card-foreground shadow-[0_14px_38px_-20px_color-mix(in_oklch,var(--foreground)_16%,transparent)] transition-[border-color] duration-300 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left media panel with PixelReveal */}
              <PixelReveal
                cellSize={52}
                corner={pattern.corner}
                waveOrigin={pattern.waveOrigin}
                maskClassName="bg-card"
                duration={560}
                stagger={480}
                amount={0.3}
                className="bg-secondary md:col-span-5"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden md:aspect-auto md:h-full md:min-h-68 lg:min-h-74">
                  <Image
                    src={vertical.image}
                    alt={vertical.title}
                    fill
                    sizes="(min-width: 1024px) 34vw, (min-width: 768px) 40vw, 100vw"
                    className="object-cover object-center transition-[filter,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[scale,filter] group-hover/card:scale-[1.045]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 left-3.5 inline-flex items-center rounded-full border border-border/60 bg-card/90 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-primary uppercase backdrop-blur-sm"
                  >
                    {vertical.roman}
                  </span>
                </div>
              </PixelReveal>

              {/* Center editorial details */}
              <div className="flex flex-col justify-between gap-5 p-[clamp(1.25rem,2.6vw,2.25rem)] md:col-span-7 md:gap-7">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                      <span className="text-primary tabular-nums">
                        {vertical.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px w-4 bg-border"
                      />
                      Vertical {vertical.roman}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center gap-1 text-[10.5px] font-semibold tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-300 group-hover/card:text-primary"
                    >
                      Explore
                      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="font-display text-[clamp(1.4rem,2.5vw,2.05rem)] leading-[1.08] font-bold tracking-[-0.025em] text-foreground transition-colors duration-300 group-hover/card:text-primary">
                    {vertical.title}
                  </h3>

                  <p className="max-w-xl text-[clamp(0.86rem,1vw,0.95rem)] leading-[1.62] text-muted-foreground">
                    {vertical.description}
                  </p>
                </div>

                {/* Capability chips */}
                <div className="flex flex-wrap gap-1.5 border-t border-border/50 pt-4">
                  {vertical.chips.slice(0, 6).map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background px-3 py-1 text-[11px] font-medium text-muted-foreground transition-colors group-hover/card:border-border"
                    >
                      <FourPointStarIcon
                        className="size-2.5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Link>

          {/* Right signature vertical rotated rail (desktop) / compact action bar (mobile) */}
          <Link
            href="/contact"
            aria-label={`Enquire about ${vertical.title}`}
            className={cn(
              "group/rail flex items-center justify-between gap-2 rounded-2xl border border-border/50 bg-card px-5 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-foreground uppercase transition-colors duration-300",
              "hover:border-primary hover:bg-primary hover:text-primary-foreground",
              "md:flex-col md:justify-center md:gap-4 md:rounded-3xl md:px-0 md:py-5",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            )}
          >
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 shrink-0 transition-transform duration-300 group-hover/rail:translate-x-0.5 group-hover/rail:-translate-y-0.5 md:order-1"
            />
            <span className="md:[writing-mode:vertical-rl] md:rotate-180">
              Start a project
            </span>
          </Link>
        </div>
      </motion.div>
    </article>
  );
}

export function VerticalsStackList() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start 110px", "end end"],
  });

  return (
    <section
      id="verticals-index"
      aria-labelledby="verticals-list-heading"
      className="bg-background pt-[clamp(2.5rem,5.5vw,4.5rem)] pb-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-[clamp(2rem,4vw,3.25rem)] flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.2em] text-foreground uppercase">
              <FourPointStarIcon
                className="size-3 shrink-0 text-primary"
                aria-hidden="true"
              />
              Our Services
            </span>
            <h2
              id="verticals-list-heading"
              className="font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-foreground"
            >
              Six verticals,{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-primary">
                built in depth.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-[clamp(0.875rem,1.02vw,0.95rem)] leading-[1.6] text-muted-foreground md:text-right">
            Scroll through the stacked deck to explore every capability across
            strategy, creative, media, PR, creators, and events.
          </p>
        </motion.div>

        {/* Sticky stacked list */}
        <div
          ref={stackRef}
          className="flex flex-col gap-[clamp(1.25rem,2.6vw,2rem)] [--vertical-stack-base:5.25rem] lg:[--vertical-stack-base:6.5rem]"
        >
          {VERTICALS.map((vertical, index) => (
            <StackedVerticalCard
              key={vertical.slug}
              vertical={vertical}
              index={index}
              total={VERTICALS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
