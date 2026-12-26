"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { SiteLogo } from "@/components/site-logo";
import { FourPointStarIcon } from "@/components/social-icons";
import { cn } from "@/lib/utils";

const DURATION_MS = 1050;
const HOLD_MS = 140;
const EXIT_MS = 520;
const EASE = [0.22, 1, 0.36, 1] as const;

export function HairlinePreloader({
  onRevealStart,
  onComplete,
}: {
  onRevealStart: () => void;
  onComplete: () => void;
}) {
  const [exiting, setExiting] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);
  const starRef = useRef<HTMLSpanElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);
  const revealFiredRef = useRef(false);

  useEffect(() => {
    let raf = 0;
    let holdTimer = 0;
    let exitTimer = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 3);

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`;
      }
      if (starRef.current) {
        starRef.current.style.left = `${eased * 100}%`;
        starRef.current.style.transform = `translate(-50%, -50%) rotate(${eased * 180}deg)`;
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${Math.round(eased * 100)}%`;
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
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: EXIT_MS / 1000, ease: EASE }}
      className={cn(
        "dark fixed inset-0 z-100 flex flex-col justify-between bg-background p-[clamp(1.25rem,3vw,2.5rem)] text-foreground",
        exiting && "pointer-events-none"
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 mask-[radial-gradient(ellipse_65%_75%_at_75%_25%,var(--foreground)_0%,transparent_75%)] bg-[repeating-linear-gradient(-45deg,transparent_0px,transparent_18px,color-mix(in_oklch,var(--foreground)_6%,transparent)_18px,color-mix(in_oklch,var(--foreground)_6%,transparent)_19px)]"
      />

      <div className="relative flex items-center justify-between text-[10.5px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        <span>ADMR Technologies</span>
        <span className="tabular-nums">01 — 06 Verticals</span>
      </div>

      <motion.div
        animate={exiting ? { y: -18, opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.42, ease: EASE }}
        className="relative mx-auto flex w-full max-w-sm flex-col items-center gap-7"
      >
        <SiteLogo className="h-10 text-foreground sm:h-12" />

        <div className="relative h-px w-full bg-border">
          <div
            ref={barRef}
            style={{ transform: "scaleX(0)" }}
            className="h-full w-full origin-left bg-primary will-change-transform"
          />
          <span
            ref={starRef}
            aria-hidden="true"
            style={{ left: "0%", transform: "translate(-50%, -50%)" }}
            className="absolute top-1/2 text-primary will-change-transform"
          >
            <FourPointStarIcon className="size-3.5" />
          </span>
        </div>
      </motion.div>

      <div className="relative flex items-center justify-between text-[10.5px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        <span>Integrated Marketing Agency</span>
        <span ref={pctRef} className="text-foreground tabular-nums">
          0%
        </span>
      </div>
    </motion.div>
  );
}
