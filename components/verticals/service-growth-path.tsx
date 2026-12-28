"use client";

import { useCallback, useEffect, useRef } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";
import type { GrowthPathStage, VerticalDetail } from "@/lib/verticals";

const CURVE_D =
  "M 24 510 C 66 565, 118 578, 152 560 C 215 525, 275 450, 338 416 C 392 387, 452 372, 520 374 C 598 376, 680 400, 772 378 C 856 358, 932 288, 1020 212 C 1068 172, 1110 156, 1142 152";

/** Exact coordinates (%) inside the 1200x620 stage canvas matching the PDF curve. */
const STAGE_POSITIONS = [
  { left: "4%", top: "61%" }, // Stage 01 — above Node 1
  { left: "32%", top: "73%" }, // Stage 02 — below-right of Node 2
  { left: "41%", top: "40%" }, // Stage 03 — closer above Node 3
  { left: "69%", top: "65%" }, // Stage 04 — below-right of Node 4
  { left: "70%", top: "13%" }, // Stage 05 — closer above Node 5
] as const;

/** Normalized thresholds along the SVG path where each node & stage activates. */
const NODE_THRESHOLDS = [0.1, 0.28, 0.45, 0.67, 0.86] as const;

const NODES = [
  { cx: 146, cy: 562 },
  { cx: 336, cy: 417 },
  { cx: 522, cy: 374 },
  { cx: 774, cy: 377 },
] as const;

function AnimatedStageCallout({
  stage,
  progress,
  at,
}: {
  stage: GrowthPathStage;
  progress: MotionValue<number>;
  at: number;
}) {
  const start = Math.max(0, at - 0.08);
  const end = Math.min(1, at + 0.06);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [18, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="relative flex items-start gap-2 will-change-[transform,opacity]"
    >
      <span
        aria-hidden="true"
        className="-mt-7 -ml-1 shrink-0 font-serif text-[clamp(4.25rem,6.5vw,6rem)] leading-[0.82] font-normal italic text-primary/18 select-none"
      >
        {stage.num}
      </span>

      <div className="flex max-w-[14.5rem] flex-col">
        <p className="text-[9.5px] font-semibold tracking-[0.18em] text-primary uppercase">
          {stage.label}
        </p>
        <h3 className="mt-0.5 font-display text-[clamp(1.05rem,1.45vw,1.25rem)] leading-tight font-semibold tracking-[-0.02em] text-foreground">
          {stage.title}
        </h3>
        <p className="mt-1 text-[11.5px] leading-[1.52] text-muted-foreground">
          {stage.description}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {stage.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-border/70 bg-card px-2.5 py-0.5 text-[9.5px] font-medium text-muted-foreground"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function AnimatedSvgNode({
  cx,
  cy,
  progress,
  at,
  isFinal,
}: {
  cx: number;
  cy: number;
  progress: MotionValue<number>;
  at: number;
  isFinal?: boolean;
}) {
  const start = Math.max(0, at - 0.05);
  const end = Math.min(1, at + 0.05);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const scale = useTransform(progress, [start, end], [0.35, 1]);

  if (isFinal) {
    return (
      <motion.g
        style={{
          opacity,
          scale,
          transformOrigin: `${cx}px ${cy}px`,
        }}
      >
        <circle
          cx={cx}
          cy={cy}
          r="34"
          fill="none"
          stroke="var(--foreground)"
          strokeOpacity="0.08"
          strokeWidth="1"
        />
        <circle
          cx={cx}
          cy={cy}
          r="23"
          fill="var(--card)"
          filter="url(#growthNodeShadow)"
        />
        <circle cx={cx} cy={cy} r="9" fill="var(--foreground)" />
      </motion.g>
    );
  }

  return (
    <motion.g
      filter="url(#growthNodeShadow)"
      style={{
        opacity,
        scale,
        transformOrigin: `${cx}px ${cy}px`,
      }}
    >
      <circle cx={cx} cy={cy} r="16" fill="var(--card)" />
      <circle cx={cx} cy={cy} r="6.5" fill="var(--primary)" />
    </motion.g>
  );
}

function MobileStageRow({
  stage,
  progress,
  at,
  isLast,
}: {
  stage: GrowthPathStage;
  progress: MotionValue<number>;
  at: number;
  isLast: boolean;
}) {
  const start = Math.max(0, at - 0.12);
  const end = Math.min(1, at + 0.06);
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  const y = useTransform(progress, [start, end], [16, 0]);
  const dotScale = useTransform(progress, [start, end], [0.5, 1]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="relative will-change-[transform,opacity]"
    >
      <motion.span
        aria-hidden="true"
        style={{ scale: dotScale }}
        className="absolute top-1.5 -left-[29px] flex size-4 items-center justify-center rounded-full bg-card shadow-[0_3px_10px_rgba(14,26,31,0.16)]"
      >
        <span
          className={cn(
            "rounded-full",
            isLast ? "size-2 bg-foreground" : "size-1.5 bg-primary",
          )}
        />
      </motion.span>

      <div className="relative flex items-start gap-2">
        <span
          aria-hidden="true"
          className="-mt-4 -ml-1 shrink-0 font-serif text-[3.5rem] leading-[0.85] font-normal italic text-primary/18 select-none"
        >
          {stage.num}
        </span>

        <div className="flex flex-col">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
            {stage.label}
          </p>
          <h3 className="mt-0.5 font-display text-[18px] leading-tight font-semibold tracking-[-0.02em] text-foreground">
            {stage.title}
          </h3>
          <p className="mt-1 text-[13px] leading-[1.55] text-muted-foreground">
            {stage.description}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {stage.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-border/70 bg-card px-2.5 py-0.5 text-[10.5px] font-medium text-muted-foreground"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ServiceGrowthPath({ detail }: { detail: VerticalDetail }) {
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const mobileListRef = useRef<HTMLDivElement>(null);
  const curvePathRef = useRef<SVGPathElement>(null);
  const arrowGroupRef = useRef<SVGGElement>(null);
  const curveLengthRef = useRef(0);

  // Desktop: pins cleanly below the header so all 5 stages stay on screen start → finish
  const { scrollYProgress: desktopRaw } = useScroll({
    target: desktopTrackRef,
    offset: ["start 96px", "end end"],
  });
  const desktopSmooth = useSpring(desktopRaw, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });
  // Finish drawing slightly before unpinning so the completed path rests in view
  const desktopProgress = useTransform(desktopSmooth, [0, 0.92], [0, 1], {
    clamp: true,
  });

  // Mobile: straight vertical line draws steadily across the full list scroll
  const { scrollYProgress: mobileRaw } = useScroll({
    target: mobileListRef,
    offset: ["start 0.82", "end 0.72"],
  });
  const mobileProgress = useSpring(mobileRaw, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const arrowOpacity = useTransform(desktopProgress, [0, 0.025], [0, 1]);
  const arrowStrokeOpacity = useTransform(
    desktopProgress,
    [0, 0.28, 0.68, 1],
    [0.5, 0.76, 1, 1],
  );
  const mobileArrowOpacity = useTransform(mobileProgress, [0, 0.03], [0, 1]);
  const mobileArrowTop = useTransform(mobileProgress, (v) => `${v * 100}%`);

  const updateCurveAndArrow = useCallback((value: number) => {
    const pathEl = curvePathRef.current;
    const arrowEl = arrowGroupRef.current;
    if (!pathEl) return;

    const total = curveLengthRef.current || pathEl.getTotalLength();
    if (total <= 0) return;
    curveLengthRef.current = total;

    const clamped = Math.max(0, Math.min(1, value));
    // Fixed dashOffset = 0 + gap = 2 * total prevents any round-cap dot from rendering at the end
    pathEl.style.strokeDasharray = `${clamped * total} ${total * 2}`;
    pathEl.style.strokeDashoffset = "0";
    pathEl.style.opacity = clamped <= 0.002 ? "0" : "1";

    if (!arrowEl) return;
    const dist = clamped * total;
    const eps = Math.min(2, total * 0.01);
    const pt = pathEl.getPointAtLength(dist);
    const pPrev = pathEl.getPointAtLength(Math.max(0, dist - eps));
    const pNext = pathEl.getPointAtLength(Math.min(total, dist + eps));
    const angle =
      (Math.atan2(pNext.y - pPrev.y, pNext.x - pPrev.x) * 180) / Math.PI;

    arrowEl.setAttribute(
      "transform",
      `translate(${pt.x.toFixed(2)} ${pt.y.toFixed(2)}) rotate(${angle.toFixed(2)})`,
    );
  }, []);

  useEffect(() => {
    const pathEl = curvePathRef.current;
    if (pathEl) {
      curveLengthRef.current = pathEl.getTotalLength();
    }
    updateCurveAndArrow(desktopProgress.get());
  }, [desktopProgress, updateCurveAndArrow]);

  useMotionValueEvent(desktopProgress, "change", updateCurveAndArrow);

  return (
    <section
      aria-labelledby="growth-path-heading"
      className="overflow-x-clip bg-background py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground lg:py-0"
    >
      {/* Desktop sticky scroll track: keeps heading, curve, and stages 01–05 fully in view */}
      <div ref={desktopTrackRef} className="hidden lg:block lg:h-[170svh]">
        <div className="sticky top-24 flex h-[calc(100svh-6rem)] items-center">
          <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
            <div className="relative mx-auto aspect-[1200/620] w-full max-w-[min(100%,calc((100svh-9.5rem)*1200/620))]">
          {/* Intro header sitting in top-left open space above the curve */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-md space-y-3 pt-4"
          >
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
              (03) Our Growth Path
            </p>
            <h2
              id="growth-path-heading"
              className="font-display text-[clamp(2.25rem,3.6vw,3.35rem)] leading-[1.05] font-semibold tracking-[-0.03em]"
            >
              {detail.growthPathLead}
              <br />
              <span className="font-serif text-[1.06em] leading-[1.04] font-normal italic text-primary">
                {detail.growthPathAccent}
              </span>
            </h2>
            <p className="max-w-sm pt-1 text-[13.5px] leading-[1.65] text-muted-foreground">
              {detail.growthPathIntro}
            </p>
          </motion.div>

          {/* Scroll-drawn tapered-gradient SVG S-curve with arrow head & shadowed nodes */}
          <svg
            viewBox="0 0 1200 620"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="growthCurveGrad"
                x1="0"
                y1="560"
                x2="1150"
                y2="160"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
                <stop offset="28%" stopColor="var(--primary)" stopOpacity="0.72" />
                <stop offset="68%" stopColor="var(--primary)" stopOpacity="1" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="1" />
              </linearGradient>

              <filter
                id="growthCurveShadow"
                x="-10%"
                y="-20%"
                width="120%"
                height="160%"
              >
                <feDropShadow
                  dx="0"
                  dy="10"
                  stdDeviation="9"
                  floodColor="#EE7923"
                  floodOpacity="0.24"
                />
              </filter>

              <filter
                id="growthNodeShadow"
                x="-60%"
                y="-60%"
                width="220%"
                height="220%"
              >
                <feDropShadow
                  dx="0"
                  dy="4"
                  stdDeviation="6"
                  floodColor="#0E1A1F"
                  floodOpacity="0.14"
                />
              </filter>
            </defs>

            {/* Scroll-drawn curve path + moving arrowhead grouped for unified shadow */}
            <g filter="url(#growthCurveShadow)">
              <path
                ref={curvePathRef}
                d={CURVE_D}
                stroke="url(#growthCurveGrad)"
                strokeWidth="6.5"
                strokeLinecap="round"
                fill="none"
                style={{ opacity: 0 }}
              />

              <motion.g
                ref={arrowGroupRef}
                style={{ opacity: arrowOpacity }}
              >
                <motion.path
                  d="M -20 -13 L 0 0 L -20 13"
                  stroke="var(--primary)"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  style={{ strokeOpacity: arrowStrokeOpacity }}
                />
              </motion.g>
            </g>

            {/* Nodes 1 - 4 */}
            {NODES.map((node, i) => (
              <AnimatedSvgNode
                key={i}
                cx={node.cx}
                cy={node.cy}
                progress={desktopProgress}
                at={NODE_THRESHOLDS[i]}
              />
            ))}

            {/* Node 5 — larger halo ring with dark center dot */}
            <AnimatedSvgNode
              cx={1020}
              cy={212}
              progress={desktopProgress}
              at={NODE_THRESHOLDS[4]}
              isFinal
            />
          </svg>

          {/* 5 borderless floating stage callouts synced with each node */}
          {detail.growthPathStages.map((stage, idx) => {
            const pos = STAGE_POSITIONS[idx];
            return (
              <div
                key={stage.label}
                style={{ left: pos.left, top: pos.top }}
                className="absolute z-10"
              >
                <AnimatedStageCallout
                  stage={stage}
                  progress={desktopProgress}
                  at={NODE_THRESHOLDS[idx]}
                />
              </div>
            );
          })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet straight vertical line timeline with scroll-draw animation */}
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)] lg:hidden">
          <div className="mb-8 space-y-3">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase">
              (03) Our Growth Path
            </p>
            <h2 className="font-display text-[clamp(2rem,5.5vw,2.75rem)] leading-[1.06] font-semibold tracking-[-0.03em]">
              {detail.growthPathLead}{" "}
              <span className="font-serif text-[1.06em] font-normal italic text-primary">
                {detail.growthPathAccent}
              </span>
            </h2>
            <p className="max-w-md text-[13.5px] leading-[1.6] text-muted-foreground">
              {detail.growthPathIntro}
            </p>
          </div>

          <div
            ref={mobileListRef}
            className="relative flex flex-col gap-8 pl-9"
          >
            {/* Scroll-drawn straight vertical orange line with moving arrowhead */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 left-3.5 w-[3px]"
            >
              <motion.div
                style={{ scaleY: mobileProgress }}
                className="h-full w-full origin-top rounded-full bg-primary shadow-[0_0_12px_rgba(238,121,35,0.35)] will-change-transform"
              />
              <motion.svg
                width="14"
                height="10"
                viewBox="0 0 14 10"
                fill="none"
                style={{
                  top: mobileArrowTop,
                  opacity: mobileArrowOpacity,
                }}
                className="absolute left-1/2 -translate-x-1/2 -translate-y-full text-primary drop-shadow-[0_2px_6px_rgba(238,121,35,0.4)]"
              >
                <path
                  d="M 2 2 L 7 7.5 L 12 2"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </div>

            {detail.growthPathStages.map((stage, idx) => (
              <MobileStageRow
                key={stage.label}
                stage={stage}
                progress={mobileProgress}
                at={(idx + 0.35) / detail.growthPathStages.length}
                isLast={idx === detail.growthPathStages.length - 1}
              />
            ))}
          </div>
      </div>
    </section>
  );
}
