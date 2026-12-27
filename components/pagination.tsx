// Hairline UI · pagination · MIT License
// Copyright (c) 2026 Hairline UI · https://hairlineui.com/license#components

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { NumberRoll } from "./number-roll";
import {
  EASE_OUT,
  EASE_THROW,
  INTERACTION_FOCUS,
  INTERACTION_PRESS,
  useInteractionReducedMotion,
} from "./ui-interaction-motion";

export interface PaginationProps {
  page?: number;
  defaultPage?: number;
  pageCount: number;
  onPageChange?: (page: number) => void;
  /** Pages either side of the current one. */
  siblings?: number;
  /** Build hrefs so pages are real links (good for search engines). */
  hrefFor?: (page: number) => string;
  className?: string;
}

type Slot = number | "gap-start" | "gap-end";

function windowFor(page: number, count: number, siblings: number): Slot[] {
  const total = siblings * 2 + 5;
  if (count <= total) return Array.from({ length: count }, (_, i) => i + 1);
  const left = Math.max(page - siblings, 2);
  const right = Math.min(page + siblings, count - 1);
  const showLeftGap = left > 3;
  const showRightGap = right < count - 2;
  if (!showLeftGap) {
    return [
      ...Array.from({ length: 3 + siblings * 2 }, (_, i) => i + 1),
      "gap-end",
      count,
    ];
  }
  if (!showRightGap) {
    return [
      1,
      "gap-start",
      ...Array.from(
        { length: 3 + siblings * 2 },
        (_, i) => count - (2 + siblings * 2) + i
      ),
    ];
  }
  return [
    1,
    "gap-start",
    ...Array.from({ length: right - left + 1 }, (_, i) => left + i),
    "gap-end",
    count,
  ];
}

function Arrow({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5">
      <path
        d={back ? "M10 3.5 5.5 8l4.5 4.5" : "M6 3.5 10.5 8 6 12.5"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Pagination({
  page: controlled,
  defaultPage = 1,
  pageCount,
  onPageChange,
  siblings = 1,
  hrefFor,
  className,
}: PaginationProps) {
  const count = Math.max(1, Math.floor(pageCount) || 1);
  const reduced = useInteractionReducedMotion();
  const listRef = React.useRef<HTMLDivElement>(null);
  const [own, setOwn] = React.useState(defaultPage);
  const page = Math.min(Math.max(1, controlled ?? own), count);
  const [mark, setMark] = React.useState<{ x: number; w: number } | null>(null);
  const [ready, setReady] = React.useState(false);
  const slots = windowFor(page, count, siblings);

  const go = (p: number) => {
    const next = Math.min(Math.max(1, p), count);
    if (next === page) return;
    if (controlled === undefined) setOwn(next);
    onPageChange?.(next);
  };

  React.useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = list.querySelector<HTMLElement>('[aria-current="page"]');
      if (!el || !el.offsetWidth) return setMark(null);
      const next = { x: el.offsetLeft, w: el.offsetWidth };
      setMark((p) => (p && p.x === next.x && p.w === next.w ? p : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [page, count]);

  React.useEffect(() => {
    if (!mark || ready) return;
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [mark, ready]);

  const long = count > 9999;
  const btn = cn(
    "inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full text-[13px] tabular-nums cursor-pointer disabled:cursor-default disabled:opacity-35",
    INTERACTION_PRESS,
    INTERACTION_FOCUS
  );

  return (
    <nav aria-label="Pagination" className={cn("@container w-full", className)}>
      <div className="flex items-center justify-center gap-1">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => go(page - 1)}
          className={cn(
            btn,
            "text-muted-foreground hover:bg-accent hover:text-foreground"
          )}
        >
          <Arrow back />
        </button>

        <div
          ref={listRef}
          className={cn(
            "relative hidden items-center gap-1",
            long ? "@[30rem]:flex" : "@[22rem]:flex"
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-8 rounded-full bg-foreground"
            style={{
              transform: `translateX(${mark?.x ?? 0}px)`,
              width: mark?.w ?? 0,
              opacity: mark ? 1 : 0,
              transition:
                reduced || !ready
                  ? "none"
                  : `transform 420ms ${EASE_THROW}, width 300ms ${EASE_OUT}`,
            }}
          />
          {slots.map((slot) => {
            if (typeof slot !== "number") {
              return (
                <span
                  key={slot}
                  aria-hidden="true"
                  className="inline-flex size-8 items-center justify-center text-[13px] text-muted-foreground"
                >
                  …
                </span>
              );
            }
            const itemClass = cn(
              btn,
              "relative z-10 px-1 transition-colors duration-300",
              slot === page
                ? "text-background"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            );
            return hrefFor ? (
              <a
                key={slot}
                href={hrefFor(slot)}
                aria-label={`Page ${slot}`}
                aria-current={slot === page ? "page" : undefined}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  go(slot);
                }}
                className={itemClass}
              >
                {slot}
              </a>
            ) : (
              <button
                key={slot}
                type="button"
                aria-label={`Page ${slot}`}
                aria-current={slot === page ? "page" : undefined}
                onClick={() => go(slot)}
                className={itemClass}
              >
                {slot}
              </button>
            );
          })}
        </div>

        <span
          className={cn(
            "inline-flex items-center gap-1 px-2 text-[13px] text-muted-foreground tabular-nums",
            long ? "@[30rem]:hidden" : "@[22rem]:hidden"
          )}
        >
          <span className="font-medium text-foreground">
            <NumberRoll value={page} />
          </span>
          of {count}
        </span>

        <button
          type="button"
          aria-label="Next page"
          disabled={page >= count}
          onClick={() => go(page + 1)}
          className={cn(
            btn,
            "text-muted-foreground hover:bg-accent hover:text-foreground"
          )}
        >
          <Arrow />
        </button>
      </div>
    </nav>
  );
}

export default Pagination;
