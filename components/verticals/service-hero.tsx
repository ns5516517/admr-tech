"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { Button } from "@/components/button";
import type { FunnelRow, Vertical } from "@/lib/verticals";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const ROW_WIDTHS = ["w-full", "w-[90%]", "w-[78%]", "w-[68%]"] as const;

function funnelToneClass(tone: FunnelRow["tone"]) {
  switch (tone) {
    case "dark":
      return "bg-background text-foreground border border-border/60";
    case "slate":
      return "bg-foreground/15 text-foreground border border-border/50";
    case "primary":
      return "bg-primary text-primary-foreground border border-primary";
    case "cream":
      return "bg-foreground text-background border border-foreground/80";
  }
}

export function ServiceHero({ vertical }: { vertical: Vertical }) {
  const lenis = useLenis();
  const { detail } = vertical;

  const scrollToProcess = () => {
    const el = document.querySelector("#how-we-work");
    if (el instanceof HTMLElement) {
      if (lenis) {
        lenis.scrollTo(el, { offset: -72, duration: 1.0 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      aria-labelledby="service-hero-heading"
      className="dark relative isolate overflow-x-clip bg-background text-foreground"
    >
      {/* Shared dark brand atmosphere + diagonal hairline texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-background"
      >
        <Image
          src="/images/hero-bg-hd.jpg"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/40 via-background/35 to-background/85" />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="absolute inset-0 mask-[radial-gradient(ellipse_65%_80%_at_75%_25%,var(--foreground)_0%,transparent_75%)] bg-[repeating-linear-gradient(-45deg,transparent_0px,transparent_18px,color-mix(in_oklch,var(--foreground)_7%,transparent)_18px,color-mix(in_oklch,var(--foreground)_7%,transparent)_19px)]"
        />
      </div>

      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)] pt-[clamp(6.5rem,10vw,8.75rem)] pb-[clamp(3.25rem,6vw,5.25rem)]">
        {/* Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="mb-[clamp(1.75rem,3.5vw,2.75rem)] flex flex-wrap items-center gap-2 text-[11.5px] font-medium text-muted-foreground"
        >
          <Link
            href="/"
            className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:text-foreground"
          >
            Home
          </Link>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <Link
            href="/verticals"
            className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:text-foreground"
          >
            Verticals
          </Link>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <span aria-current="page" className="text-primary">
            {vertical.title}
          </span>
        </motion.nav>

        <div className="grid grid-cols-1 items-center gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12">
          {/* Left headline column */}
          <div className="flex flex-col gap-[clamp(1.1rem,2vw,1.6rem)] lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: EASE }}
              className="flex items-center gap-3"
            >
              <span
                className="h-px w-6 bg-primary sm:w-7"
                aria-hidden="true"
              />
              <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
                {vertical.roman} {vertical.title}
              </p>
            </motion.div>

            <motion.h1
              id="service-hero-heading"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="font-display text-[clamp(2.65rem,5.9vw,5rem)] leading-[1.06] font-bold tracking-[-0.035em] text-foreground"
            >
              <span className="block">{detail.heroLines[0]}</span>
              <span className="block">
                {detail.heroLines[1]}{" "}
                <span className="font-serif text-[1.06em] leading-[1.04] font-normal italic text-primary">
                  {detail.heroLines[2]}
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              className="max-w-lg text-[clamp(0.92rem,1.1vw,1.02rem)] leading-[1.65] text-muted-foreground"
            >
              {detail.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-[13px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                {detail.heroCta}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={scrollToProcess}
                className="h-11 border border-border/80 bg-transparent px-5 text-[13px] font-medium text-foreground hover:bg-card/50"
              >
                See how we work
              </Button>
            </motion.div>
          </div>

          {/* Right growth funnel card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-border/70 bg-card p-[clamp(1.25rem,2.4vw,1.85rem)] text-card-foreground shadow-[0_24px_60px_-28px_rgba(0,0,0,0.45)] backdrop-blur-sm">
              <div className="mb-5 flex items-center justify-between gap-2">
                <p className="text-[10.5px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                  {detail.funnelTitle}
                </p>
                <span className="flex items-center gap-1" aria-hidden="true">
                  <span className="size-1.5 rounded-full bg-primary" />
                  <span className="size-1.5 rounded-full bg-border" />
                  <span className="size-1.5 rounded-full bg-border" />
                </span>
              </div>

              <div className="flex flex-col items-center gap-2.5">
                {detail.funnelRows.map((row, idx) => (
                  <motion.div
                    key={row.stage}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.28 + idx * 0.08,
                      ease: EASE,
                    }}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-[12.5px] transition-transform duration-300 hover:scale-[1.015]",
                      ROW_WIDTHS[idx] ?? "w-full",
                      funnelToneClass(row.tone)
                    )}
                  >
                    <span className="font-display font-semibold tracking-[-0.01em]">
                      {row.stage}
                    </span>
                    <span className="truncate text-[11px] font-medium opacity-85">
                      {row.channels}
                    </span>
                  </motion.div>
                ))}
              </div>

              <p className="mt-5 border-t border-border/60 pt-4 text-[12px] leading-relaxed text-muted-foreground">
                {detail.funnelCaption}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
