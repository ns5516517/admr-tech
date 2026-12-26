"use client";

import { FourPointStarIcon } from "@/components/social-icons";
import { VelocityMarquee } from "@/components/velocity-marquee";
import { cn } from "@/lib/utils";

export type MarqueePhrase = {
  text: string;
  outlined?: boolean;
};

const DEFAULT_MARQUEE_ITEMS: MarqueePhrase[] = [
  { text: "Digital Marketing" },
  { text: "Brand Strategy & Creatives", outlined: true },
  { text: "Media Planning & Buying" },
  { text: "Public Relations Services", outlined: true },
  { text: "Celebrity & Influencer Marketing" },
  { text: "Events Management", outlined: true },
];

export function AboutMarquee({
  variant = "cream",
  items = DEFAULT_MARQUEE_ITEMS,
}: {
  variant?: "cream" | "card" | "primary" | "dark";
  items?: MarqueePhrase[];
}) {
  const isPrimary = variant === "primary";
  const isCard = variant === "card";
  const isDark = variant === "dark";

  return (
    <section
      aria-label="Agency capabilities marquee"
      className={cn(
        "overflow-x-clip py-[clamp(1.75rem,3.6vw,3rem)]",
        isPrimary
          ? "bg-primary text-primary-foreground"
          : isCard
            ? "border-y border-border/50 bg-card text-foreground"
            : isDark
              ? "dark border-y border-border/50 bg-background text-foreground"
              : "border-y border-border/50 bg-background text-foreground"
      )}
    >
      <VelocityMarquee
        baseSpeed={58}
        scrollBoost={0.42}
        gap="clamp(1.75rem, 4vw, 3.75rem)"
        label={items.map((item) => item.text).join(", ")}
      >
        {items.map((item) => (
          <div
            key={item.text}
            className="inline-flex shrink-0 items-center gap-[clamp(1.75rem,4vw,3.75rem)]"
          >
            <span
              className={cn(
                "font-display text-[clamp(2.35rem,6.8vw,6rem)] leading-[0.95] font-bold tracking-[-0.03em] whitespace-nowrap uppercase",
                item.outlined
                  ? isPrimary
                    ? "text-primary [paint-order:stroke_fill] [-webkit-text-stroke:3px_color-mix(in_oklch,var(--primary-foreground)_55%,transparent)]"
                    : isCard
                      ? "text-card [paint-order:stroke_fill] [-webkit-text-stroke:3px_color-mix(in_oklch,var(--foreground)_38%,transparent)]"
                      : "text-background [paint-order:stroke_fill] [-webkit-text-stroke:3px_color-mix(in_oklch,var(--foreground)_38%,transparent)]"
                  : isPrimary
                    ? "text-primary-foreground"
                    : "text-foreground"
              )}
            >
              {item.text}
            </span>
            <FourPointStarIcon
              className={cn(
                "size-[clamp(1.1rem,2vw,1.65rem)] shrink-0",
                isPrimary ? "dark text-background" : "text-primary"
              )}
              aria-hidden="true"
            />
          </div>
        ))}
      </VelocityMarquee>
    </section>
  );
}
