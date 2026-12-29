"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLenis } from "lenis/react";
import { buttonVariants } from "@/components/button";
import { FourPointStarIcon } from "@/components/social-icons";
import { VERTICALS, type Vertical } from "@/lib/verticals";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

// Symmetrical arc geometry: stacked tightly at progress 0, fanned smoothly into an arc by ~82%.
const FAN_TARGETS = [
  { xPct: -215, y: 46, rotate: -10, stackRotate: -3.5, stackY: 6 },
  { xPct: -129, y: 16, rotate: -5.5, stackRotate: -2, stackY: 3 },
  { xPct: -43, y: 2, rotate: -1.8, stackRotate: -0.7, stackY: 0 },
  { xPct: 43, y: 2, rotate: 1.8, stackRotate: 0.7, stackY: -2 },
  { xPct: 129, y: 16, rotate: 5.5, stackRotate: 2, stackY: -4 },
  { xPct: 215, y: 46, rotate: 10, stackRotate: 3.5, stackY: -6 },
];

// Tighter mobile arc percentages so all 6 cards stay framed inside narrow screens.
const MOBILE_X_PCT = [-102, -62, -21, 21, 62, 102];

function FannedCard({
  vertical,
  index,
  progress,
  reduced,
  compact,
}: {
  vertical: Vertical;
  index: number;
  progress: MotionValue<number>;
  reduced: boolean;
  compact: boolean;
}) {
  const target = FAN_TARGETS[index];
  const endX = compact ? MOBILE_X_PCT[index] : target.xPct;
  const endY = compact ? target.y * 0.55 : target.y;
  const endRotate = compact ? target.rotate * 0.7 : target.rotate;

  const x = useTransform(progress, [0, 0.82], ["0%", `${endX}%`]);
  const y = useTransform(progress, [0, 0.82], [target.stackY, endY]);
  const rotate = useTransform(
    progress,
    [0, 0.82],
    [target.stackRotate, endRotate]
  );

  return (
    <motion.div
      style={{
        x: reduced ? `${endX}%` : x,
        y: reduced ? endY : y,
        rotate: reduced ? endRotate : rotate,
        zIndex: VERTICALS.length - Math.abs(index - 2.5),
      }}
      className={cn(
        "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform",
        compact ? "w-26 sm:w-32" : "w-42 lg:w-46 xl:w-50"
      )}
    >
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.6,
          delay: 0.24 + index * 0.05,
          ease: EASE,
        }}
        className="relative aspect-3/4 w-full overflow-hidden rounded-2xl bg-card md:rounded-3xl"
      >
        <Image
          src={vertical.image}
          alt={vertical.title}
          fill
          preload={index < 3}
          sizes={
            compact
              ? "(min-width: 640px) 128px, 104px"
              : "(min-width: 1280px) 200px, (min-width: 1024px) 184px, 168px"
          }
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-background/95 via-background/25 to-transparent"
        />
        <div className="absolute right-2.5 bottom-2.5 left-2.5 space-y-0.5 md:right-3.5 md:bottom-3.5 md:left-3.5 md:space-y-1">
          <span className="inline-block text-[9px] font-semibold tracking-[0.16em] text-primary uppercase tabular-nums md:text-[10px]">
            {vertical.roman}
          </span>
          <p className="font-display text-[10px] leading-tight font-semibold text-foreground sm:text-[11px] md:text-[13.5px]">
            {vertical.title}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function VerticalsHero() {
  const lenis = useLenis();
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Smooth spring follow so wheel flicks and Lenis scroll glide the fan open/closed fluidly.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  });

  const handleExplore = () => {
    const target = document.querySelector("#verticals-index");
    if (target instanceof HTMLElement) {
      if (lenis) {
        lenis.scrollTo(target, { offset: -80, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="verticals-hero-heading"
      className="dark relative isolate overflow-x-clip bg-background text-foreground"
    >
      {/* Subtle architectural orbital rings drawn strictly from existing foreground token */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute top-[20%] left-1/2 size-[clamp(26rem,68vw,64rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/5" />
        <div className="absolute top-[20%] left-1/2 size-[clamp(36rem,88vw,84rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/4" />
        <div className="absolute top-[20%] left-1/2 size-[clamp(18rem,44vw,42rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="container mx-auto flex flex-col items-center px-[clamp(0.75rem,2vw,1.5rem)] pt-[clamp(6.5rem,10vw,9rem)] pb-[clamp(4rem,8vw,7rem)]">
        {/* Centered monumental hero statement */}
        <div className="flex max-w-4xl flex-col items-center text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/55 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.2em] text-foreground uppercase backdrop-blur-sm"
          >
            <FourPointStarIcon
              className="size-3 shrink-0 text-primary"
              aria-hidden="true"
            />
            Our Verticals · 01 — 06
          </motion.span>

          <div className="mt-[clamp(1.25rem,2.4vw,1.85rem)] py-1">
            <motion.h1
              id="verticals-hero-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: EASE }}
              className="font-display text-[clamp(2.65rem,6.8vw,5.9rem)] leading-[1.08] font-bold tracking-[-0.035em] text-foreground"
            >
              Every channel.
              <br />
              <span className="font-serif text-[1.06em] font-normal italic text-primary">
                Orchestrated as one.
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
            className="mt-[clamp(1rem,2vw,1.5rem)] max-w-xl text-[clamp(0.88rem,1.1vw,1.02rem)] leading-[1.65] text-muted-foreground"
          >
            Six specialist disciplines spanning digital performance, brand
            craft, 360° media, earned press, creators, and live experiences —
            united under one accountable team.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            className="mt-[clamp(1.5rem,2.8vw,2.25rem)] flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/contact"
              className={buttonVariants({
                variant: "primary",
                size: "lg",
                className: "h-11 gap-2 px-6 text-[13px] font-semibold",
              })}
            >
              Start a project
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleExplore}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-border/70 bg-card/45 px-5 text-[13px] font-medium text-foreground backdrop-blur-sm transition-colors hover:border-primary/60 hover:text-primary"
            >
              Explore verticals
              <ArrowDown className="size-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        </div>

        {/* Desktop scroll-driven center stack → curved fan */}
        <div
          aria-label="Six verticals fanned deck"
          className="relative mt-[clamp(2.5rem,4.5vw,4rem)] hidden h-[clamp(20rem,28vw,25rem)] w-full md:block"
        >
          {VERTICALS.map((vertical, index) => (
            <FannedCard
              key={vertical.slug}
              vertical={vertical}
              index={index}
              progress={smoothProgress}
              reduced={shouldReduceMotion}
              compact={false}
            />
          ))}
        </div>

        {/* Mobile/tablet compact scroll-driven center stack → curved fan */}
        <div
          aria-label="Six verticals fanned deck"
          className="relative mt-8 block h-56 w-full sm:h-64 md:hidden"
        >
          {VERTICALS.map((vertical, index) => (
            <FannedCard
              key={vertical.slug}
              vertical={vertical}
              index={index}
              progress={smoothProgress}
              reduced={shouldReduceMotion}
              compact
            />
          ))}
        </div>
      </div>
    </section>
  );
}
