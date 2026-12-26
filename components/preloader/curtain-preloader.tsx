"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { NumberRoll } from "@/components/number-roll";
import { SiteLogo } from "@/components/site-logo";
import { cn } from "@/lib/utils";

const COLUMNS = 6;
const STAGGER_MS = 65;
const EXIT_SETTLE_MS = 1050;
const HOLD_AT_100_MS = 220;

const CURTAIN_SPRING = {
  type: "spring" as const,
  stiffness: 130,
  damping: 22,
  mass: 0.9,
};

const MIN_DISPLAY_MS = 550;
const MAX_WAIT_MS = 4500;

function BottomCaption({
  value,
  duration,
  roll,
}: {
  value: number;
  duration: number;
  roll: boolean;
}) {
  return (
    <div className="flex w-full items-end justify-between gap-4 px-[clamp(1rem,3vw,2.75rem)] pb-[clamp(1.25rem,3vw,2.75rem)]">
      <div className="flex min-w-0 flex-col items-start gap-[clamp(0.45rem,1vw,0.85rem)]">
        <SiteLogo className="h-[clamp(1.45rem,2.8vw,2.35rem)] text-foreground" />
        <p className="font-display text-[clamp(1.85rem,5.4vw,5.25rem)] leading-[0.94] font-semibold tracking-[-0.035em] text-foreground">
          ADMR{" "}
          <span className="font-serif font-normal italic text-primary">
            Technologies
          </span>
        </p>
      </div>

      <div className="shrink-0 text-right font-display text-[clamp(1.5rem,3.6vw,3.25rem)] leading-[0.94] font-semibold tracking-[-0.03em] text-foreground tabular-nums">
        {roll ? (
          <NumberRoll value={value} suffix="%" duration={duration} />
        ) : (
          <NumberRoll value={100} suffix="%" duration={0} />
        )}
      </div>
    </div>
  );
}

export function CurtainPreloader({
  theme = "dark",
  onRevealStart,
  onComplete,
}: {
  theme?: "dark" | "light";
  onRevealStart: () => void;
  onComplete: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const revealFiredRef = useRef(false);

  useEffect(() => {
    const startTime = performance.now();
    const timers: number[] = [];
    const cleanups: (() => void)[] = [];
    let cancelled = false;
    let finished = false;
    let maxSeen = 0;

    let domScore =
      document.readyState === "complete"
        ? 50
        : document.readyState === "interactive"
          ? 35
          : 15;
    let fontScore = 0;
    let imageScore = 0;

    const finish = () => {
      if (cancelled || finished) return;
      finished = true;

      const elapsed = performance.now() - startTime;
      const waitMs = Math.max(0, MIN_DISPLAY_MS - elapsed);

      timers.push(
        window.setTimeout(() => {
          if (cancelled) return;
          maxSeen = 100;
          setProgress(100);

          timers.push(
            window.setTimeout(() => {
              if (cancelled) return;
              if (!revealFiredRef.current) {
                revealFiredRef.current = true;
                onRevealStart();
              }
              setExiting(true);

              const totalExitMs = (COLUMNS - 1) * STAGGER_MS + EXIT_SETTLE_MS;
              timers.push(window.setTimeout(onComplete, totalExitMs));
            }, HOLD_AT_100_MS)
          );
        }, waitMs)
      );
    };

    const report = () => {
      if (cancelled || finished) return;
      const total = Math.min(99, Math.round(domScore + fontScore + imageScore));
      if (total > maxSeen) {
        maxSeen = total;
        setProgress(total);
      }
      if (domScore === 50 && fontScore === 15 && imageScore === 35) {
        finish();
      }
    };

    // Track eager/visible images so cached or slow hero media drives real progress
    const images = Array.from(document.querySelectorAll("img")).filter(
      (img) => img.loading !== "lazy"
    );
    if (images.length === 0) {
      imageScore = 35;
    } else {
      let loadedCount = 0;
      const onImgDone = () => {
        loadedCount += 1;
        imageScore = (loadedCount / images.length) * 35;
        report();
      };
      for (const img of images) {
        if (img.complete) {
          loadedCount += 1;
        } else {
          img.addEventListener("load", onImgDone, { once: true });
          img.addEventListener("error", onImgDone, { once: true });
          cleanups.push(() => {
            img.removeEventListener("load", onImgDone);
            img.removeEventListener("error", onImgDone);
          });
        }
      }
      imageScore = (loadedCount / images.length) * 35;
    }

    // Track web fonts
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        fontScore = 15;
        report();
      });
    } else {
      fontScore = 15;
    }

    // Track document readiness
    const onDomReady = () => {
      domScore = Math.max(domScore, 35);
      report();
    };
    const onWindowLoad = () => {
      domScore = 50;
      imageScore = 35;
      report();
      finish();
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", onDomReady, { once: true });
      cleanups.push(() =>
        document.removeEventListener("DOMContentLoaded", onDomReady)
      );
    }
    if (document.readyState !== "complete") {
      window.addEventListener("load", onWindowLoad, { once: true });
      cleanups.push(() => window.removeEventListener("load", onWindowLoad));
    }

    // Schedule initial reading asynchronously to avoid synchronous setState in effect
    timers.push(window.setTimeout(report, 0));

    // Safety cap so slow third-party requests never trap the user
    timers.push(window.setTimeout(finish, MAX_WAIT_MS));

    return () => {
      cancelled = true;
      for (const id of timers) window.clearTimeout(id);
      for (const cleanup of cleanups) cleanup();
    };
  }, [onComplete, onRevealStart]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading ADMR Technologies"
      className={cn(
        "fixed inset-0 z-100 overflow-hidden text-foreground",
        theme === "dark" && "dark",
        exiting && "pointer-events-none"
      )}
    >
      {/* 6 equal-width vertical curtain columns */}
      <div
        aria-hidden="true"
        className="grid h-full w-full grid-cols-6"
      >
        {Array.from({ length: COLUMNS }, (_, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{ y: exiting ? "-102%" : "0%" }}
            transition={{
              ...CURTAIN_SPRING,
              delay: exiting ? (i * STAGGER_MS) / 1000 : 0,
            }}
            className={cn(
              "relative h-full w-full overflow-hidden bg-background will-change-transform",
              i < COLUMNS - 1 &&
                "after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-foreground/18"
            )}
          >
            {/* Exact 1/6 slice of the bottom caption so it rises & clips with its own column */}
            {exiting && (
              <div
                style={{ left: `${-i * 100}%` }}
                className="pointer-events-none absolute bottom-0 flex w-[600%] items-end"
              >
                <BottomCaption value={100} duration={0} roll={false} />
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Single live caption layer while counting 0 -> 100% */}
      {!exiting && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end"
        >
          <BottomCaption value={progress} duration={360} roll />
        </div>
      )}
    </div>
  );
}
