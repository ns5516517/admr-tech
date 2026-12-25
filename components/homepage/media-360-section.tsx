"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";

const EASE = [0.22, 1, 0.36, 1] as const;

const DIGITAL_CHANNELS = [
  "Google Search",
  "Google Display",
  "YouTube",
  "Meta",
  "LinkedIn",
  "X",
  "Taboola",
  "Outbrain",
  "Programmatic",
  "OTT / CTV",
  "In-App",
];

const TRADITIONAL_CHANNELS = [
  "Television",
  "Print",
  "Radio",
  "Hoardings & OOH",
  "Transit",
  "Cinema",
];

export function Media360Section() {
  return (
    <section
      id="media-360"
      className="bg-background py-14 text-foreground sm:py-18 lg:py-22"
    >
      <div className="container mx-auto px-2.5">
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Heading + copy + pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="space-y-6 md:col-span-6 lg:space-y-7"
          >
            <div className="space-y-3">
              <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
                (03) 360° Media
              </p>
              <h2 className="font-display text-[2.25rem] leading-[1.03] font-semibold tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.5rem]">
                Online meets
                <br />
                <span className="font-serif text-[1.08em] font-normal italic text-primary">
                  offline.
                </span>
              </h2>
              <p className="max-w-md text-[13.5px] leading-relaxed text-muted-foreground sm:text-sm lg:text-[15px]">
                Traditional and digital platforms, planned, bought and optimised
                as one media plan — so every rupee works together.
              </p>
            </div>

            {/* Mobile-only image placed between description and chips (matches mobile PDF) */}
            <div className="relative aspect-1241/1026 overflow-hidden rounded-[22px] border border-border/50 bg-card md:hidden">
              <Image
                src="/images/ecosystem-media-pdf.jpg"
                alt="Integrated 360 degree outdoor, broadcast and digital media campaign"
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="dark absolute right-3 bottom-3 left-3 rounded-xl border border-border/40 bg-background/88 px-4 py-3 text-foreground backdrop-blur-md">
                <h3 className="font-display text-[17px] leading-snug font-semibold tracking-tight">
                  Smarter planning.{" "}
                  <span className="font-serif text-[1.08em] font-normal italic text-primary">
                    Wider reach.
                  </span>
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                Digital
              </p>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {DIGITAL_CHANNELS.map((channel) => (
                  <Badge
                    key={channel}
                    variant="outline"
                    className="h-auto rounded-full border-border/70 bg-card px-3.5 py-1.5 text-[11px] font-medium text-foreground sm:px-4 sm:py-2 sm:text-[12px]"
                  >
                    {channel}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                Traditional
              </p>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {TRADITIONAL_CHANNELS.map((channel) => (
                  <Badge
                    key={channel}
                    className="h-auto rounded-full bg-foreground px-3.5 py-1.5 text-[11px] font-medium text-background sm:px-4 sm:py-2 sm:text-[12px]"
                  >
                    {channel}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Desktop/Tablet right visual card matched to exact PDF image aspect */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="relative hidden aspect-1241/1026 overflow-hidden rounded-3xl border border-border/50 bg-card md:col-span-6 md:block"
          >
            <Image
              src="/images/ecosystem-media-pdf.jpg"
              alt="Integrated 360 degree outdoor, broadcast and digital media campaign"
              fill
              sizes="50vw"
              className="object-cover"
            />
            <div className="dark absolute right-4 bottom-4 left-4 max-w-md rounded-2xl border border-border/40 bg-background/88 p-5 text-foreground backdrop-blur-md lg:right-auto lg:bottom-6 lg:left-6 lg:px-6 lg:py-5">
              <h3 className="font-display text-[22px] leading-[1.15] font-semibold tracking-tight lg:text-[26px]">
                Smarter planning.{" "}
                <span className="font-serif text-[1.08em] font-normal italic text-primary">
                  Wider reach.
                </span>
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground lg:text-[13px]">
                Right platforms, right locations, right timing — tracked end to
                end.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
