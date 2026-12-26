"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { FourPointStarIcon } from "@/components/social-icons";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "D", "M", "R"];
const DURATION_MS = 1100;
const HOLD_MS = 160;
const EXIT_MS = 720;
const EASE = [0.76, 0, 0.24, 1] as const;

export function WordmarkPreloader({
  onRevealStart,
  onComplete,
}: {
  onRevealStart: () => void;
  onComplete: () => void;
}) {
  const [exiting, setExiting] = useState(false);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const countRef = useRef<HTMLSpanElement | null>(null);
  const revealFiredRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    let holdTimer = 0;
    let exitTimer = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3);

      // Variable weight wave sweeping left-to-right from 200 -> 860 -> 680
      const waveCenter = eased * (LETTERS.length + 1.2) - 0.6;
      LETTERS.forEach((_, idx) => {
        const el = letterRefs.current[idx];
        if (!el) return;
        const dist = Math.abs(idx - waveCenter);
        const crest = Math.exp(-(dist * dist) / 1.15);
        const settled = t > 0.72 ? (t - 0.72) / 0.28 : 0;
        const baseWeight = 220 + settled * 460;
        const weight = Math.round(
          Math.min(900, Math.max(200, baseWeight + crest * (860 - baseWeight)))
        );
        el.style.fontWeight = String(weight);
        el.style.fontVariationSettings = `"wght" ${weight}`;
      });

      if (countRef.current) {
        countRef.current.textContent = String(Math.round(eased * 100)).padStart(
          2,
          "0"
        );
      }

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        holdTimer = window.setTimeout(() => {
          if (!revealFiredRef.current) {
            revealFiredRef.current = true;
            onRevealStart();
          }
          setExiting(true);
          exitTimer = window.setTimeout(onComplete, EXIT_MS);
        }, HOLD_MS);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
    };
  }, [onComplete, onRevealStart]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading ADMR Technologies"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={{
        clipPath: exiting ? "inset(0% 0% 100% 0%)" : "inset(0% 0% 0% 0%)",
      }}
      transition={{ duration: EXIT_MS / 1000, ease: EASE }}
      className={cn(
        "dark fixed inset-0 z-100 flex flex-col items-center justify-center overflow-hidden bg-background text-foreground",
        exiting && "pointer-events-none"
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 mask-[radial-gradient(ellipse_70%_75%_at_50%_50%,var(--foreground)_0%,transparent_78%)] bg-[repeating-linear-gradient(-45deg,transparent_0px,transparent_22px,color-mix(in_oklch,var(--foreground)_6%,transparent)_22px,color-mix(in_oklch,var(--foreground)_6%,transparent)_23px)]"
      />

      <motion.div
        animate={exiting ? { y: -28, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex flex-col items-center gap-5 px-6 text-center"
      >
        <div
          aria-hidden="true"
          className="font-display flex items-baseline text-[clamp(4.2rem,14vw,11rem)] leading-[0.9] tracking-[-0.04em] text-foreground select-none"
        >
          {LETTERS.map((char, idx) => (
            <span
              key={char}
              ref={(el) => {
                letterRefs.current[idx] = el;
              }}
              style={{
                fontWeight: 220,
                fontVariationSettings: '"wght" 220',
              }}
              className="inline-block will-change-[font-weight]"
            >
              {char}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-muted-foreground uppercase">
          <FourPointStarIcon
            className="size-3 shrink-0 animate-spin text-primary [animation-duration:6s]"
            aria-hidden="true"
          />
          <span>Technologies</span>
          <span aria-hidden="true" className="h-px w-8 bg-border" />
          <span
            ref={countRef}
            className="min-w-[2.2ch] text-right font-mono text-foreground tabular-nums"
          >
            00
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
