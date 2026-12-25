"use client";

import { useEffect, type ReactNode } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { cancelFrame, frame, MotionConfig } from "motion/react";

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

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          autoRaf: false,
          lerp: 0.1,
          duration: 1.1,
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.5,
        }}
      >
        <LenisMotionSync />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
