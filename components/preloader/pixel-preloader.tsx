"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { SiteLogo } from "@/components/site-logo";
import { cn } from "@/lib/utils";

const HOLD_MS = 620;
const TILE_DURATION_MS = 460;
const STAGGER_MS = 480;

const subscribeNoop = () => () => {};
const getGridSnapshot = () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const target = w < 640 ? 78 : 112;
  const cols = Math.max(5, Math.round(w / target));
  const cell = w / cols;
  const rows = Math.max(6, Math.ceil(h / cell));
  return `${cols}x${rows}`;
};
const getServerGridSnapshot = () => "";

export function PixelPreloader({
  onRevealStart,
  onComplete,
}: {
  onRevealStart: () => void;
  onComplete: () => void;
}) {
  const gridKey = useSyncExternalStore(
    subscribeNoop,
    getGridSnapshot,
    getServerGridSnapshot
  );
  const grid = useMemo(() => {
    if (!gridKey) return null;
    const [cols, rows] = gridKey.split("x").map(Number);
    return { cols, rows };
  }, [gridKey]);

  const [revealing, setRevealing] = useState(false);
  const revealFiredRef = useRef(false);

  const tiles = useMemo(() => {
    if (!grid) return [];
    const maxDist = Math.max(1, grid.cols - 1 + (grid.rows - 1));
    return Array.from({ length: grid.cols * grid.rows }, (_, i) => {
      const col = i % grid.cols;
      const row = Math.floor(i / grid.cols);
      const norm = (col + row) / maxDist;
      const delay = Math.round(norm * STAGGER_MS);
      return { key: i, delay };
    });
  }, [grid]);

  useEffect(() => {
    if (!grid) return;
    let doneTimer = 0;
    const startTimer = window.setTimeout(() => {
      if (!revealFiredRef.current) {
        revealFiredRef.current = true;
        onRevealStart();
      }
      setRevealing(true);
      doneTimer = window.setTimeout(
        onComplete,
        TILE_DURATION_MS + STAGGER_MS + 60
      );
    }, HOLD_MS);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(doneTimer);
    };
  }, [grid, onComplete, onRevealStart]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading ADMR Technologies"
      className={cn(
        "dark fixed inset-0 z-100 overflow-hidden text-foreground",
        revealing && "pointer-events-none"
      )}
    >
      {/* Solid cover until client dimensions are available */}
      {!grid ? (
        <div className="absolute inset-0 bg-background" />
      ) : (
        <div
          aria-hidden="true"
          style={{
            gridTemplateColumns: `repeat(${grid.cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${grid.rows}, minmax(0, 1fr))`,
          }}
          className="absolute inset-0 grid"
        >
          {tiles.map((tile) => (
            <span
              key={tile.key}
              style={{
                transformOrigin: "bottom right",
                transform: revealing ? "scale(0)" : "scale(1.015)",
                transitionProperty: "transform",
                transitionDuration: `${TILE_DURATION_MS}ms`,
                transitionTimingFunction: "cubic-bezier(0.7, 0, 0.2, 1)",
                transitionDelay: `${tile.delay}ms`,
              }}
              className="block bg-background will-change-transform"
            />
          ))}
        </div>
      )}

      <div
        className={cn(
          "pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 transition-[opacity,scale] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
          revealing ? "scale-95 opacity-0" : "scale-100 opacity-100"
        )}
      >
        <SiteLogo className="h-11 text-foreground sm:h-14" />
        <span className="text-[10.5px] font-semibold tracking-[0.26em] text-muted-foreground uppercase">
          Six Verticals · One Team
        </span>
      </div>
    </div>
  );
}
