"use client";

import { useMemo, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { VerticalDetail } from "@/lib/verticals";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

function ScrollChar({
  char,
  accent,
  progress,
  range,
}: {
  char: string;
  accent: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={cn(
        accent ? "font-serif font-normal italic text-primary" : "text-foreground"
      )}
    >
      {char}
    </motion.span>
  );
}

export function ServiceOverview({ detail }: { detail: VerticalDetail }) {
  const statementRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ["start 0.88", "end 0.44"],
  });

  const { words, totalChars, fullText } = useMemo(() => {
    const out: { text: string; isSpace: boolean; accent: boolean }[] = [];
    for (const seg of detail.overviewSegments) {
      const parts = seg.text.split(/(\s+)/);
      for (const part of parts) {
        if (!part) continue;
        out.push({
          text: part,
          isSpace: /^\s+$/.test(part),
          accent: Boolean(seg.accent),
        });
      }
    }
    const count = out.reduce(
      (sum, word) => sum + (word.isSpace ? 0 : Array.from(word.text).length),
      0
    );
    return {
      words: out,
      totalChars: Math.max(1, count),
      fullText: detail.overviewSegments.map((s) => s.text).join(""),
    };
  }, [detail.overviewSegments]);

  let charCursor = 0;

  return (
    <section
      aria-label="Overview"
      className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        {/* Scroll-linked color-reveal statement matching homepage Who We Are */}
        <div className="grid gap-4 pb-[clamp(2.25rem,4.5vw,3.5rem)] md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3 md:pt-2">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
              (01) Overview
            </p>
          </div>

          <h2
            ref={statementRef}
            className="font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.24] font-medium tracking-[-0.025em] md:col-span-9"
          >
            <span className="sr-only">{fullText}</span>
            <span aria-hidden="true">
              {words.map((word, wIdx) => {
                if (word.isSpace) {
                  return <span key={wIdx}> </span>;
                }
                const chars = Array.from(word.text);
                return (
                  <span key={wIdx} className="inline-block whitespace-nowrap">
                    {chars.map((char, cIdx) => {
                      const idx = charCursor++;
                      const start = idx / totalChars;
                      const end = Math.min(1, start + 1 / totalChars + 0.04);
                      return (
                        <ScrollChar
                          key={cIdx}
                          char={char}
                          accent={word.accent}
                          progress={scrollYProgress}
                          range={[start, end]}
                        />
                      );
                    })}
                  </span>
                );
              })}
            </span>
          </h2>
        </div>

        {/* 3 outcome pillar cards with crisp hover inversion (2-col on mobile) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-5">
          {detail.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
              className={cn(
                "group relative flex h-full flex-col gap-2.5 rounded-2xl border border-border/70 bg-card p-4 text-card-foreground transition-[background-color,color,border-color,box-shadow] duration-300 sm:gap-3 sm:p-[clamp(1.25rem,2.4vw,1.85rem)]",
                "hover:border-foreground hover:bg-foreground hover:text-background hover:shadow-[0_18px_40px_-24px_color-mix(in_oklch,var(--foreground)_35%,transparent)]",
                idx === detail.pillars.length - 1 && "col-span-2 md:col-span-1"
              )}
            >
              <span className="text-[11px] font-semibold tracking-[0.16em] text-primary tabular-nums">
                {pillar.index}
              </span>
              <h3 className="font-display text-[clamp(1.15rem,1.45vw,1.35rem)] font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-background">
                {pillar.title}
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-muted-foreground transition-colors duration-300 group-hover:text-background/75">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
