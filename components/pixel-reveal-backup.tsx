"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useInView } from "motion/react";
import {
  EASE_OUT,
  useInteractionReducedMotion,
} from "@/components/ui-interaction-motion";
import { cn } from "@/lib/utils";

export type PixelCorner =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export interface PixelRevealProps {
  children: ReactNode;
  /** Target square tile size in px used to derive rows/cols from the card size. */
  cellSize?: number;
  /** Corner that each masked grid box shrinks into. */
  corner?: PixelCorner;
  /** Corner where the diagonal stagger wave begins. */
  waveOrigin?: PixelCorner;
  /** Background class of the mask boxes (match the section canvas behind the card). */
  maskClassName?: string;
  /** Duration of each tile's shrink animation in ms. */
  duration?: number;
  /** Total stagger spread across the grid in ms. */
  stagger?: number;
  /** Initial delay before this card's reveal wave begins in ms. */
  delay?: number;
  /** Fraction of the card visible before triggering reveal (0–1). */
  amount?: number;
  className?: string;
}

const ORIGIN_MAP: Record<PixelCorner, string> = {
  "top-left": "0% 0%",
  "top-right": "100% 0%",
  "bottom-left": "0% 100%",
  "bottom-right": "100% 100%",
};

export function PixelReveal({
  children,
  cellSize = 56,
  corner = "bottom-right",
  waveOrigin = "top-left",
  maskClassName = "bg-background",
  duration = 560,
  stagger = 520,
  delay = 0,
  amount = 0.4,
  className,
}: PixelRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useInteractionReducedMotion();
  const inView = useInView(ref, { once: true, amount });
  const [grid, setGrid] = useState({ cols: 6, rows: 4 });
  const [measured, setMeasured] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  // Measure actual card dimensions before paint and lock grid once the reveal starts
  // so newly inserted tiles never mount already at scale(0).
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced || animating || unmounted) return;

    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      const cols = Math.min(12, Math.max(2, Math.round(width / cellSize)));
      const rows = Math.min(10, Math.max(2, Math.round(height / cellSize)));
      setGrid((prev) =>
        prev.cols === cols && prev.rows === rows ? prev : { cols, rows }
      );
      setMeasured(true);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [cellSize, reduced, animating, unmounted]);

  // Wait one painted frame after both `measured` and `inView` are true so every
  // tile starts from scale(1.04) and transitions together across the entire card.
  useEffect(() => {
    if (reduced || !measured || !inView || animating || unmounted) return;
    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setAnimating(true);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [reduced, measured, inView, animating, unmounted]);

  // Remove overlay DOM nodes once every tile has finished shrinking.
  useEffect(() => {
    if (reduced || !animating || unmounted) return;
    const timer = window.setTimeout(
      () => setUnmounted(true),
      delay + stagger + duration + 100
    );
    return () => window.clearTimeout(timer);
  }, [reduced, animating, unmounted, delay, stagger, duration]);

  const tiles = useMemo(() => {
    const { cols, rows } = grid;
    const maxDist = Math.max(1, cols - 1 + (rows - 1));
    const list: { key: string; tileDelay: number }[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const rx =
          waveOrigin === "top-right" || waveOrigin === "bottom-right"
            ? cols - 1 - c
            : c;
        const ry =
          waveOrigin === "bottom-left" || waveOrigin === "bottom-right"
            ? rows - 1 - r
            : r;
        const progress = (rx + ry) / maxDist;
        // Subtle deterministic jitter keeps the pixel wave organic without hydration drift.
        const jitter = (((r * 13 + c * 7) % 5) / 5) * 0.14;
        const tileDelay = delay + Math.min(1, progress + jitter * 0.45) * stagger;
        list.push({ key: `${cols}x${rows}-${r}-${c}`, tileDelay });
      }
    }

    return list;
  }, [grid, waveOrigin, delay, stagger]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      {children}

      {!reduced && !unmounted && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px z-20 grid"
          style={{
            gridTemplateColumns: `repeat(${grid.cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${grid.rows}, minmax(0, 1fr))`,
          }}
        >
          {tiles.map(({ key, tileDelay }) => (
            <span
              key={key}
              className={cn("block will-change-transform", maskClassName)}
              style={{
                transformOrigin: ORIGIN_MAP[corner],
                transform: animating ? "scale(0)" : "scale(1.04)",
                transition: animating
                  ? `transform ${duration}ms ${EASE_OUT} ${Math.round(tileDelay)}ms`
                  : "none",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
