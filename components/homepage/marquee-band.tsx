"use client";

import { FourPointStarIcon } from "@/components/social-icons";
import { VelocityMarquee } from "@/components/velocity-marquee";

const ITEMS = [
  "Digital Marketing",
  "Brand Strategy & Creatives",
  "Media Planning & Buying",
  "Public Relations",
  "Celebrity & Influencer",
  "Event Management",
];

export function MarqueeBand() {
  return (
    <div
      className="relative overflow-hidden bg-primary py-2.5 text-primary-foreground select-none sm:py-2.5 lg:py-3"
      aria-label="Core marketing verticals"
    >
      <VelocityMarquee
        baseSpeed={58}
        scrollBoost={0.42}
        gap="clamp(1.25rem, 2vw, 2rem)"
        label={ITEMS.join(", ")}
      >
        {ITEMS.map((item) => (
          <div
            key={item}
            className="inline-flex shrink-0 items-center gap-5 whitespace-nowrap sm:gap-6 lg:gap-8"
          >
            <span className="font-display text-[15px] leading-tight font-semibold tracking-[-0.015em] sm:text-[17px] lg:text-[19px] xl:text-[21px]">
              {item}
            </span>
            <span className="dark inline-flex items-center text-background">
              <FourPointStarIcon
                className="size-3.5 shrink-0 sm:size-4 lg:size-4.5"
                aria-hidden="true"
              />
            </span>
          </div>
        ))}
      </VelocityMarquee>
    </div>
  );
}
