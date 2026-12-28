"use client";

import { motion } from "motion/react";
import { ServiceIcon } from "@/components/verticals/service-icons";
import type { VerticalDetail } from "@/lib/verticals";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServiceCapabilities({ detail }: { detail: VerticalDetail }) {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="bg-secondary/55 py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-[clamp(2rem,4vw,3rem)] flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="space-y-3">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
              (02) What We Do
            </p>
            <h2
              id="capabilities-heading"
              className="font-display text-[clamp(2rem,3.9vw,3.35rem)] leading-[1.06] font-semibold tracking-[-0.03em]"
            >
              {detail.capabilitiesLead}
              <br />
              <span className="font-serif text-[1.06em] font-normal italic text-primary">
                {detail.capabilitiesAccent}
              </span>
            </h2>
          </div>

          <p className="max-w-xs text-[13.5px] leading-[1.6] text-muted-foreground sm:text-sm md:text-right">
            {detail.capabilitiesIntro}
          </p>
        </motion.div>

        {/* Flush 4x3 ruled capability grid (2x2 on mobile) */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border/70 bg-border/70 lg:grid-cols-4">
          {detail.capabilities.map((cap, idx) => (
            <motion.article
              key={cap.index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.4,
                delay: Math.min((idx % 4) * 0.05, 0.18),
                ease: EASE,
              }}
              className="group flex h-full flex-col justify-between gap-5 bg-background p-4 transition-colors duration-300 hover:bg-card sm:gap-7 sm:p-[clamp(1.25rem,2.2vw,1.75rem)]"
            >
              <div className="flex items-start justify-between gap-3">
                <ServiceIcon
                  name={cap.icon}
                  className="size-5.5 shrink-0 text-primary transition-transform duration-300 group-hover:scale-110"
                />
                <span className="text-[10.5px] font-semibold tracking-[0.14em] text-muted-foreground/70 tabular-nums transition-colors group-hover:text-primary">
                  {cap.index}
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-[clamp(1rem,1.2vw,1.1rem)] leading-snug font-semibold tracking-[-0.015em] text-foreground transition-colors group-hover:text-primary">
                  {cap.title}
                </h3>
                <p className="text-[13px] leading-[1.58] text-muted-foreground">
                  {cap.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
