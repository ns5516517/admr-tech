"use client";

import { useEffect, useMemo, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface VariableWeightSegment {
  text: string;
  className?: string;
}

export interface VariableWeightTextProps {
  /** Plain text string to animate. Use `segments` when styling parts differently. */
  text?: string;
  /** Text segments with optional per-segment classes (e.g. `text-primary`). */
  segments?: VariableWeightSegment[];
  /** Resting variable font weight (`wght` axis). */
  restWeight?: number;
  /** Target variable font weight directly under the pointer. */
  activeWeight?: number;
  /** Wave falloff radius relative to the container width. */
  radiusRatio?: number;
  /** Per-frame smoothing factor (0–1). */
  ease?: number;
  className?: string;
  charClassName?: string;
}

export function VariableWeightText({
  text,
  segments,
  restWeight = 780,
  activeWeight = 200,
  radiusRatio = 0.2,
  ease = 0.16,
  className,
  charClassName,
}: VariableWeightTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pointerXRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { chars, fullText, tokens } = useMemo(() => {
    const resolved = segments ?? (text ? [{ text }] : []);
    const flatChars = resolved.flatMap((segment) =>
      Array.from(segment.text).map((char) => ({
        char,
        className: segment.className,
      }))
    );

    const grouped: {
      isSpace: boolean;
      items: { char: string; className?: string; index: number }[];
    }[] = [];

    flatChars.forEach((item, index) => {
      const isSpace = item.char === " ";
      const prev = grouped[grouped.length - 1];
      if (isSpace) {
        grouped.push({ isSpace: true, items: [{ ...item, index }] });
      } else if (prev && !prev.isSpace) {
        prev.items.push({ ...item, index });
      } else {
        grouped.push({ isSpace: false, items: [{ ...item, index }] });
      }
    });

    return {
      fullText: resolved.map((segment) => segment.text).join(""),
      chars: flatChars,
      tokens: grouped,
    };
  }, [segments, text]);

  const weightsRef = useRef<number[]>([]);

  useEffect(() => {
    weightsRef.current = chars.map(() => restWeight);
    charRefs.current.forEach((el) => {
      if (el) el.style.fontVariationSettings = `"wght" ${restWeight}`;
    });
  }, [chars, restWeight]);

  useEffect(() => {
    if (!shouldReduceMotion) return;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    pointerXRef.current = null;
    weightsRef.current = chars.map(() => restWeight);
    charRefs.current.forEach((el) => {
      if (el) el.style.fontVariationSettings = `"wght" ${restWeight}`;
    });
  }, [shouldReduceMotion, chars, restWeight]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scheduleFrame = () => {
    if (shouldReduceMotion || rafRef.current !== null) return;

    const tick = () => {
      const container = containerRef.current;
      if (!container) {
        rafRef.current = null;
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const radius = Math.max(containerRect.width * radiusRatio, 90);
      const pointerX = pointerXRef.current;
      let moving = false;

      chars.forEach(({ char }, index) => {
        const el = charRefs.current[index];
        if (!el || char === " ") return;

        let target = restWeight;
        if (pointerX !== null) {
          const rect = el.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const dist = pointerX - centerX;
          const influence = Math.exp(
            -(dist * dist) / (2 * radius * radius * 0.36)
          );
          target = restWeight + (activeWeight - restWeight) * influence;
        }

        const current = weightsRef.current[index] ?? restWeight;
        const next = current + (target - current) * ease;

        if (Math.abs(target - next) > 0.6) {
          weightsRef.current[index] = next;
          moving = true;
        } else {
          weightsRef.current[index] = target;
        }

        el.style.fontVariationSettings = `"wght" ${weightsRef.current[index].toFixed(1)}`;
      });

      if (moving) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  return (
    <span
      ref={containerRef}
      onPointerMove={(e) => {
        if (shouldReduceMotion) return;
        pointerXRef.current = e.clientX;
        scheduleFrame();
      }}
      onPointerLeave={() => {
        pointerXRef.current = null;
        scheduleFrame();
      }}
      onPointerCancel={() => {
        pointerXRef.current = null;
        scheduleFrame();
      }}
      className={cn("inline-block cursor-default select-none", className)}
    >
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true" className="contents">
        {tokens.map((token, tokenIndex) =>
          token.isSpace ? (
            token.items.map(({ index, className: segmentClassName }) => (
              <span
                key={index}
                ref={(el) => {
                  charRefs.current[index] = el;
                }}
                style={{ fontVariationSettings: `"wght" ${restWeight}` }}
                className={cn(
                  "inline-block w-[0.22em]",
                  segmentClassName,
                  charClassName
                )}
              >
                {"\u00A0"}
              </span>
            ))
          ) : (
            <span
              key={`w-${tokenIndex}`}
              className="inline-block whitespace-nowrap"
            >
              {token.items.map(
                ({ char, className: segmentClassName, index }) => (
                  <span
                    key={index}
                    ref={(el) => {
                      charRefs.current[index] = el;
                    }}
                    style={{ fontVariationSettings: `"wght" ${restWeight}` }}
                    className={cn(
                      "inline-block",
                      segmentClassName,
                      charClassName
                    )}
                  >
                    {char}
                  </span>
                )
              )}
            </span>
          )
        )}
      </span>
    </span>
  );
}
