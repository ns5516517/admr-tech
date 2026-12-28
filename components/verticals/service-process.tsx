"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { VerticalDetail } from "@/lib/verticals";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServiceProcess({ detail }: { detail: VerticalDetail }) {
  return (
    <section
      id="how-we-work"
      aria-labelledby="service-process-heading"
      className="scroll-mt-20 bg-secondary/55 py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-[clamp(2rem,4.5vw,3.5rem)] space-y-3"
        >
          <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
            (04) How We Work
          </p>
          <h2
            id="service-process-heading"
            className="font-display text-[clamp(2rem,3.9vw,3.35rem)] leading-[1.06] font-semibold tracking-[-0.03em]"
          >
            {detail.processLead}{" "}
            <span className="font-serif text-[1.06em] font-normal italic text-primary">
              {detail.processAccent}
            </span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Desktop connecting hairline behind the numbered step circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-[19%] left-6 hidden h-px bg-border lg:block"
          />

          <div className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-5 lg:gap-5">
            {detail.processSteps.map((step, idx) => (
              <motion.div
                key={step.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                className={cn(
                  "group relative flex flex-col gap-3 border-t border-border/60 pt-5 lg:gap-4 lg:border-t-0 lg:pt-0",
                  idx === detail.processSteps.length - 1 &&
                    "col-span-2 lg:col-span-1",
                )}
              >
                <span className="relative z-10 inline-flex size-12 items-center justify-center rounded-full border border-border bg-card font-display text-[13px] font-semibold text-foreground tabular-nums transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_10px_24px_-10px_color-mix(in_oklch,var(--primary)_60%,transparent)]">
                  {step.index}
                </span>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-[17px] leading-snug font-semibold tracking-[-0.015em] text-foreground transition-colors group-hover:text-primary">
                    {step.title}
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
