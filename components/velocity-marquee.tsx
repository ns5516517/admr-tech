"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface VelocityMarqueeProps {
  children: ReactNode;
  /** Steady base drift speed in pixels per second. */
  baseSpeed?: number;
  /** Extra speed multiplier applied from scroll velocity. */
  scrollBoost?: number;
  /** Gap between repeated sets in CSS length syntax. */
  gap?: string;
  /** Initial direction before any scroll happens (`-1` = left, `1` = right). */
  initialDirection?: -1 | 1;
  /** Accessible label for the marquee region. */
  label?: string;
  className?: string;
}

const wrap = (min: number, max: number, value: number) => {
  const range = max - min;
  if (range <= 0) return min;
  return ((((value - min) % range) + range) % range) + min;
};

export function VelocityMarquee({
  children,
  baseSpeed = 52,
  scrollBoost = 0.35,
  gap = "clamp(2rem, 4.5vw, 4rem)",
  initialDirection = -1,
  label,
  className,
}: VelocityMarqueeProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const directionRef = useRef<-1 | 1>(initialDirection);
  const [setWidth, setSetWidth] = useState(0);
  const [copies, setCopies] = useState(2);

  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 320,
  });

  useEffect(() => {
    const container = containerRef.current;
    const firstSet = firstSetRef.current;
    if (!container || !firstSet) return;

    const measure = () => {
      const width = firstSet.offsetWidth;
      if (width <= 0) return;
      setSetWidth(width);
      // Keep at least enough copies to cover the viewport plus one full wrap cycle.
      setCopies(Math.max(2, Math.ceil(container.clientWidth / width) + 1));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(firstSet);
    return () => observer.disconnect();
  }, [children]);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || setWidth <= 0) return;

    const vel = smoothVelocity.get();
    // Latch scroll direction whenever there's meaningful scroll momentum.
    if (vel > 12) {
      directionRef.current = -1;
    } else if (vel < -12) {
      directionRef.current = 1;
    }

    const boost = Math.min(Math.abs(vel) * scrollBoost, baseSpeed * 7);
    const step =
      directionRef.current * (baseSpeed + boost) * (Math.min(delta, 64) / 1000);

    x.set(wrap(-setWidth, 0, x.get() + step));
  });

  if (shouldReduceMotion) {
    return (
      <div
        aria-label={label}
        className={cn("w-full overflow-x-clip", className)}
      >
        <div
          className="flex flex-wrap items-center justify-center"
          style={{ gap }}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label={label}
      className={cn("w-full overflow-x-clip select-none", className)}
    >
      <motion.div
        style={{ x }}
        className="flex w-max items-center will-change-transform"
      >
        <div
          ref={firstSetRef}
          className="flex shrink-0 items-center"
          style={{ gap, paddingRight: gap }}
        >
          {children}
        </div>
        {Array.from({ length: copies - 1 }, (_, copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden="true"
            className="flex shrink-0 items-center"
            style={{ gap, paddingRight: gap }}
          >
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
