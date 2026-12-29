"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useInteractionReducedMotion } from "@/components/ui-interaction-motion";
import { cn } from "@/lib/utils";

export type PixelCorner =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export interface RevealProps {
  children: ReactNode;
  /** Preserved for compatibility with the backed-up pixel animation. */
  cellSize?: number;
  corner?: PixelCorner;
  waveOrigin?: PixelCorner;
  maskClassName?: string;
  /** Preserved for compatibility with the backed-up pixel animation. */
  duration?: number;
  stagger?: number;
  /** Subtle scroll-offset stagger in ms so adjacent cards cascade as you scroll. */
  delay?: number;
  /** Preserved for compatibility with the backed-up pixel animation. */
  amount?: number;
  className?: string;
}

/**
 * Scroll-linked fade-in with a subtle slide-up as each section/card comes into view.
 * Original box/pixel reveal implementation is backed up at `components/pixel-reveal-backup.tsx`.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useInteractionReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.96", "start 0.7"],
  });

  // Convert small delay props into a light stagger offset within the scroll window.
  const startOffset = Math.min(0.22, Math.max(0, delay / 1200));
  const endOffset = Math.min(1, startOffset + 0.78);

  const opacity = useTransform(scrollYProgress, [startOffset, endOffset], [0, 1]);
  const y = useTransform(scrollYProgress, [startOffset, endOffset], [14, 0]);

  return (
    <motion.div
      ref={ref}
      style={reduced ? undefined : { opacity, y }}
      className={cn(
        "relative",
        !reduced && "will-change-[opacity,transform]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
