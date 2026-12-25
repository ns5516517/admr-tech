"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";
import { cancelFrame, frame, MotionConfig } from "motion/react";

const LENIS_OPTIONS = {
  autoRaf: false,
  lerp: 0.1,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.5,
  stopInertiaOnNavigate: true,
} as const;

function LenisMotionSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    function update(data: { timestamp: number }) {
      lenis?.raf(data.timestamp);
    }

    frame.update(update, true);
    return () => {
      cancelFrame(update);
    };
  }, [lenis]);

  return null;
}

function LenisRouteSync() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    // Re-enable scrolling if navigating away while paused, recalculate document
    // dimensions for the new route, and sync Lenis state with actual scroll position.
    lenis.start();
    lenis.reset();
    lenis.resize();
  }, [lenis, pathname]);

  return null;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={LENIS_OPTIONS}>
        <LenisMotionSync />
        <LenisRouteSync />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
