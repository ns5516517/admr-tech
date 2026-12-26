"use client";

import { FourPointStarIcon } from "@/components/social-icons";
import { VelocityMarquee } from "@/components/velocity-marquee";
import { cn } from "@/lib/utils";

const MARQUEE_ITEMS: { text: string; outlined?: boolean }[] = [
  { text: "Digital Marketing" },
  { text: "Brand Strategy & Creatives", outlined: true },
  { text: "Media Planning & Buying" },
  { text: "Public Relations Services", outlined: true },
  { text: "Celebrity & Influencer Marketing" },
  { text: "Events Management", outlined: true },
];

export function AboutMarquee() {
  return (
    <section
      aria-label="Agency capabilities marquee"
      className="overflow-x-clip border-y border-border/50 bg-background py-[clamp(1.75rem,3.6vw,3rem)] text-foreground"
    >
      <VelocityMarquee
        baseSpeed={58}
        scrollBoost={0.42}
        gap="clamp(1.75rem, 4vw, 3.75rem)"
        label="Digital marketing, brand strategy and creatives, media planning and buying, public relations services, celebrity and influencer marketing, and events management"
      >
        {MARQUEE_ITEMS.map((item) => (
          <div
            key={item.text}
            className="inline-flex shrink-0 items-center gap-[clamp(1.75rem,4vw,3.75rem)]"
          >
            <span
              className={cn(
                "font-display text-[clamp(2.35rem,6.8vw,6rem)] leading-[0.95] font-bold tracking-[-0.03em] whitespace-nowrap uppercase",
                item.outlined
                  ? "text-background [paint-order:stroke_fill] [-webkit-text-stroke:3px_color-mix(in_oklch,var(--foreground)_38%,transparent)]"
                  : "text-foreground"
              )}
            >
              {item.text}
            </span>
            <FourPointStarIcon
              className="size-[clamp(1.1rem,2vw,1.65rem)] shrink-0 text-primary"
              aria-hidden="true"
            />
          </div>
        ))}
      </VelocityMarquee>
    </section>
  );
}
