"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { NumberRoll } from "@/components/number-roll";
import { FourPointStarIcon } from "@/components/social-icons";

const EASE = [0.22, 1, 0.36, 1] as const;

type MetricItem = {
  value: number;
  suffix?: string;
  label: string;
};

// Placeholder figures from the reference — update with your verified ADMR numbers.
const METRICS: MetricItem[] = [
  { value: 20, suffix: "k", label: "Project completed" },
  { value: 8, suffix: "k", label: "Happy customers" },
  { value: 19, label: "Years experiences" },
  { value: 97, label: "Awards achievement" },
  { value: 70, label: "Crafted user-focused sites & apps." },
];

export function VerticalsMetricsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const [runKey, setRunKey] = useState(0);

  // Next.js 16 <Activity> keeps visited routes mounted across soft navigations.
  // Reset on hide so NumberRoll always starts at 00 when returning to this page.
  useLayoutEffect(() => {
    return () => {
      setStarted(false);
      setRunKey((k) => k + 1);
    };
  }, []);

  // Use a fresh IntersectionObserver per visit (avoids stale state from motion's useInView
  // firing NumberRoll off-screen right after <Activity> reveals the route).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || started) return;

    let raf1 = 0;
    let raf2 = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          raf1 = requestAnimationFrame(() => {
            raf2 = requestAnimationFrame(() => {
              setStarted(true);
            });
          });
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [started]);

  return (
    <section
      ref={sectionRef}
      aria-label="Growth metrics"
      className="overflow-clip bg-background py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        {/* Dashed hairline divider with centered pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-[clamp(2rem,4.5vw,3.5rem)] flex items-center gap-4"
        >
          <span
            aria-hidden="true"
            className="h-px flex-1 border-t border-dashed border-border/75"
          />
          <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-border/60 px-4 py-1.5 text-center text-[clamp(0.6rem,0.72vw,0.68rem)] font-semibold tracking-[0.18em] text-foreground uppercase">
            <FourPointStarIcon
              className="size-3 shrink-0 text-primary"
              aria-hidden="true"
            />
            Perfect Activity — Driving Digital Growth
          </span>
          <span
            aria-hidden="true"
            className="h-px flex-1 border-t border-dashed border-border/75"
          />
        </motion.div>

        {/* Clean open metrics (no circles, no forced height, no background) with scroll-triggered NumberRoll */}
        <div className="grid grid-cols-2 gap-x-[clamp(1rem,2.4vw,2rem)] gap-y-[clamp(1.5rem,3vw,2rem)] sm:grid-cols-3 lg:grid-cols-5">
          {METRICS.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.35,
                delay: index * 0.04,
                ease: EASE,
              }}
              className="flex flex-col items-center justify-start px-2 text-center last:col-span-2 sm:last:col-span-1"
            >
              <NumberRoll
                key={`${metric.label}-${runKey}`}
                value={started ? metric.value : 0}
                from={0}
                format={{
                  minimumIntegerDigits: String(
                    Math.abs(Math.trunc(metric.value)),
                  ).length,
                }}
                suffix={metric.suffix}
                duration={1800}
                className="font-display text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.15] font-bold tracking-[-0.035em] text-foreground"
              />
              <p className="mt-2.5 max-w-[18ch] text-[clamp(0.78rem,0.92vw,0.86rem)] leading-snug text-muted-foreground">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
