"use client";

import { useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/button";
import { FourPointStarIcon } from "@/components/social-icons";
import {
  VariableWeightText,
  type VariableWeightSegment,
} from "@/components/variable-weight-text";

const EASE = [0.22, 1, 0.36, 1] as const;

const MONUMENT_SEGMENTS: VariableWeightSegment[] = [
  { text: "Six " },
  { text: "verticals", className: "text-primary" },
];

const RIB_PATHS = Array.from({ length: 18 }, (_, i) => {
  const t = i / 17;
  const startX = -120 + t * 260;
  const startY = 390 + t * 340;
  const cp1X = 320 + t * 210;
  const cp1Y = 310 + t * 140;
  const cp2X = 560 + t * 280;
  const cp2Y = 120 + t * 220;
  const endX = 760 + t * 520;
  const endY = -80 + t * 80;
  return `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`;
});

export function AboutHero() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const ribsY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-hero-heading"
      className="dark relative isolate flex flex-col justify-between overflow-x-clip overflow-y-hidden bg-background text-foreground lg:min-h-[clamp(40rem,88svh,56rem)]"
    >
      {/* Shared dark brand atmosphere + sculptural architectural rib geometry */}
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
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/55 via-background/35 to-background" />

        <motion.svg
          style={{ y: ribsY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
          viewBox="0 0 1280 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full mask-[radial-gradient(ellipse_75%_80%_at_42%_42%,var(--foreground)_0%,transparent_78%)] text-foreground"
        >
          {RIB_PATHS.map((d, index) => (
            <path
              key={index}
              d={d}
              stroke="currentColor"
              strokeOpacity={0.045 + (index % 3) * 0.025}
              strokeWidth={
                index === 0 || index === RIB_PATHS.length - 1 ? 1.5 : 1
              }
            />
          ))}
        </motion.svg>
      </div>

      {/* Top asymmetric editorial grid */}
      <div className="container mx-auto flex flex-col px-[clamp(0.75rem,2vw,1.5rem)] pt-[clamp(6rem,11vw,9.5rem)] pb-[clamp(2rem,4vw,3.5rem)] lg:flex-1 lg:justify-between">
        <div className="grid items-start gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12">
          {/* Left subtle eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.04, ease: EASE }}
            className="lg:col-span-4 lg:pt-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/45 px-4 py-2 text-[clamp(0.625rem,0.75vw,0.7rem)] font-semibold tracking-[0.2em] text-foreground uppercase backdrop-blur-sm">
              <FourPointStarIcon
                className="size-3 shrink-0 text-primary"
                aria-hidden="true"
              />
              Get to know us
            </span>
          </motion.div>

          {/* Right headline + staggered copy & CTA */}
          <div className="flex flex-col gap-[clamp(2rem,4vw,3.5rem)] lg:col-span-8">
            <div className="overflow-hidden py-1">
              <motion.h1
                id="about-hero-heading"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
                className="max-w-3xl font-display text-[clamp(2rem,4.2vw,3.6rem)] leading-[1.06] font-bold tracking-[-0.03em] text-foreground"
              >
                One integrated agency uniting{" "}
                <span className="font-serif text-[1.08em] font-normal italic text-primary">
                  strategy, creativity
                </span>{" "}
                and{" "}
                <span className="font-serif text-[1.08em] font-normal italic text-primary">
                  media
                </span>{" "}
                as one.
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
              className="flex flex-col items-start gap-[clamp(1.25rem,2vw,1.75rem)] md:ml-auto md:max-w-md lg:mr-[clamp(0rem,4vw,3.5rem)]"
            >
              <p className="text-[clamp(0.875rem,1.05vw,0.975rem)] leading-[1.65] text-muted-foreground">
                Six specialist verticals operating as a single accountable team
                — helping ambitious brands reach the right audience, make every
                rupee work harder, and build identities people remember.
              </p>

              <Button
                variant="primary"
                size="lg"
                className="h-11 px-6 text-[13px] font-semibold"
                trailingIcon={<ArrowUpRight className="size-4" />}
                onClick={() => router.push("/contact")}
              >
                Contact us today
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Bottom monumental typographic anchor */}
        <div className="mt-[clamp(2rem,5.5vw,5.5rem)] space-y-[clamp(0.75rem,1.6vw,1.25rem)]">
          <div className="relative">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EASE }}
              className="h-px w-full origin-left bg-border/60"
            />
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: EASE }}
              className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[clamp(0.625rem,0.75vw,0.72rem)] font-medium tracking-[0.18em] text-muted-foreground uppercase"
            >
              <span>Integrated Marketing &amp; Communications</span>
              <span>
                A unit of{" "}
                <strong className="font-semibold text-foreground">
                  MONARCH INDIA
                </strong>
              </span>
            </motion.div>
          </div>

          <div className="overflow-hidden pt-1 text-center">
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: EASE }}
            >
              <VariableWeightText
                segments={MONUMENT_SEGMENTS}
                className="font-display text-[clamp(2.8rem,11.6vw,11.2rem)] leading-[0.88] tracking-[-0.045em] whitespace-nowrap text-foreground uppercase"
              />
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
