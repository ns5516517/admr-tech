"use client";

import { FourPointStarIcon } from "@/components/social-icons";

const ITEMS = [
  "Digital Marketing",
  "Brand Strategy & Creatives",
  "Media Planning & Buying",
  "Public Relations",
  "Celebrity & Influencer",
  "Event Management",
];

export function MarqueeBand() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative overflow-hidden bg-primary py-3.5 text-primary-foreground select-none sm:py-4 lg:py-4.5"
      aria-label="Core marketing verticals"
    >
      <div className="animate-marquee flex w-max items-center gap-6 sm:gap-8 lg:gap-10">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-6 whitespace-nowrap sm:gap-8 lg:gap-10"
          >
            <span className="font-display text-[17px] font-semibold tracking-[-0.015em] sm:text-[20px] lg:text-[23px]">
              {item}
            </span>
            <span className="dark inline-flex items-center text-background">
              <FourPointStarIcon
                className="size-4 shrink-0 sm:size-4.5"
                aria-hidden="true"
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
