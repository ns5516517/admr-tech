"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";

const EASE = [0.22, 1, 0.36, 1] as const;

export function PurposeSection() {
  return (
    <section
      id="purpose"
      className="bg-secondary/60 py-14 text-foreground sm:py-18 lg:py-22"
    >
      <div className="container mx-auto px-2.5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-8 space-y-3 sm:mb-10 lg:mb-12"
        >
          <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
            (08) Purpose
          </p>
          <h2 className="font-display text-[2.25rem] leading-[1.03] font-semibold tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.5rem]">
            What drives{" "}
            <span className="font-serif text-[1.08em] font-normal italic text-primary">
              us.
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <Card className="flex h-full flex-col gap-0 rounded-[22px] border border-border/70 bg-card p-6 py-6 shadow-none ring-0 sm:rounded-3xl sm:p-8 sm:py-8 lg:p-10 lg:py-10">
              <CardContent className="flex h-full flex-col justify-between gap-7 p-0 sm:gap-9">
                <p className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] text-muted-foreground uppercase sm:text-[11px]">
                  <span
                    className="size-1.5 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  Our Vision
                </p>
                <p className="font-display text-[19px] leading-[1.35] font-medium text-foreground sm:text-[21px] lg:text-[23px]">
                  To be the trusted integrated media &amp; marketing partner —
                  delivering{" "}
                  <span className="font-serif text-[1.1em] font-normal italic text-primary">
                    innovative ideas,
                  </span>{" "}
                  impactful communication and measurable results.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          >
            <Card className="flex h-full flex-col gap-0 rounded-[22px] border border-primary bg-primary p-6 py-6 text-primary-foreground shadow-none ring-0 sm:rounded-3xl sm:p-8 sm:py-8 lg:p-10 lg:py-10">
              <CardContent className="flex h-full flex-col justify-between gap-7 p-0 sm:gap-9">
                <p className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] text-foreground uppercase sm:text-[11px]">
                  <span
                    className="size-1.5 rounded-full bg-foreground"
                    aria-hidden="true"
                  />
                  Our Mission
                </p>
                <p className="font-display text-[19px] leading-[1.35] font-medium text-primary-foreground sm:text-[21px] lg:text-[23px]">
                  To empower brands with the right platforms, strategic
                  marketing and effective communication that drives{" "}
                  <span className="font-serif text-[1.1em] font-normal italic text-foreground">
                    visibility, credibility and growth.
                  </span>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
