"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const SECTORS = [
  { number: "01", name: "Real Estate" },
  { number: "02", name: "Education" },
  { number: "03", name: "Hospitality" },
  { number: "04", name: "Automobile" },
];

export function SectorsSection() {
  return (
    <section
      id="sectors"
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
            (06) Sectors
          </p>
          <h2 className="font-display text-[2.25rem] leading-[1.03] font-semibold tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.5rem]">
            Deep roots in
            <br />
            <span className="font-serif text-[1.08em] font-normal italic text-primary">
              four industries.
            </span>
          </h2>
        </motion.div>

        {/* Mobile: single panoramic image above 2x2 white cards matching mobile PDF */}
        <div className="space-y-3.5 md:hidden">
          <div className="relative aspect-1241/640 overflow-hidden rounded-[22px] border border-border/50 bg-card">
            <Image
              src="/images/sectors-panorama-pdf.jpg"
              alt="Real Estate, Education, Hospitality and Automobile sectors"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {SECTORS.map((sector) => (
              <div
                key={sector.number}
                className="rounded-2xl border border-border/70 bg-card p-4"
              >
                <p className="text-[11px] font-semibold tracking-wider text-primary">
                  {sector.number}
                </p>
                <p className="mt-1 font-display text-[17px] leading-snug font-semibold tracking-tight text-foreground">
                  {sector.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop/Tablet: ONE single unified panoramic image behind a 4-column grid with vertical separators */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative hidden aspect-1241/448 w-full overflow-hidden rounded-3xl border border-border/50 bg-card md:block"
        >
          <Image
            src="/images/sectors-panorama-pdf.jpg"
            alt="Real Estate, Education, Hospitality and Automobile sectors"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />

          {/* Subtle dark gradient scrim at bottom so sector labels read crisply */}
          <div
            aria-hidden="true"
            className="dark pointer-events-none absolute inset-0 bg-linear-to-t from-background/90 via-background/20 to-transparent"
          />

          {/* 4-column grid overlaid over the single image with vertical hairline separators */}
          <div className="dark relative z-10 grid h-full grid-cols-4">
            {SECTORS.map((sector, idx) => (
              <div
                key={sector.number}
                className={cn(
                  "flex items-end p-5 lg:p-7",
                  idx < SECTORS.length - 1 && "border-r border-border/40"
                )}
              >
                <div className="space-y-1 text-foreground">
                  <p className="text-[11px] font-semibold tracking-wider text-primary lg:text-xs">
                    {sector.number}
                  </p>
                  <h3 className="font-display text-[20px] leading-tight font-bold tracking-tight lg:text-[26px] xl:text-[28px]">
                    {sector.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
