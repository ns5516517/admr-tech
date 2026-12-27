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
      className="relative overflow-hidden bg-primary py-4 text-primary-foreground select-none sm:py-4.5 lg:py-5"
      aria-label="Core marketing verticals"
    >
      <VelocityMarquee
        baseSpeed={58}
        scrollBoost={0.42}
        gap="clamp(1.75rem, 3vw, 3rem)"
        label={ITEMS.join(", ")}
      >
        {ITEMS.map((item) => (
          <div
            key={item}
            className="inline-flex shrink-0 items-center gap-7 whitespace-nowrap sm:gap-9 lg:gap-12"
          >
            <span className="font-display text-[20px] font-semibold tracking-[-0.015em] sm:text-[24px] lg:text-[28px] xl:text-[31px]">
              {item}
            </span>
            <span className="dark inline-flex items-center text-background">
              <FourPointStarIcon
                className="size-5 shrink-0 sm:size-5.5 lg:size-6"
                aria-hidden="true"
              />
            </span>
          </div>
        ))}
      </VelocityMarquee>
    </div>
  );
}
