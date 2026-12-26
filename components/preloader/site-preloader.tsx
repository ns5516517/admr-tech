"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { useLenis } from "lenis/react";
import {
  PRELOADER_CONFIG,
  type PreloaderVariant,
} from "@/lib/preloader-config";
import { useInteractionReducedMotion } from "@/components/ui-interaction-motion";
import { CurtainPreloader } from "./curtain-preloader";
import { HairlinePreloader } from "./hairline-preloader";
import { PixelPreloader } from "./pixel-preloader";
import { WordmarkPreloader } from "./wordmark-preloader";

const STORAGE_KEY = "admr-preloader-seen";

const subscribeNoop = () => () => {};
const getSeenSnapshot = () => {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};
const getServerSeenSnapshot = () => false;

export function SitePreloader({
  variant = PRELOADER_CONFIG.variant,
  showOnEveryLoad = PRELOADER_CONFIG.showOnEveryLoad,
}: {
  variant?: PreloaderVariant;
  showOnEveryLoad?: boolean;
}) {
  const reduced = useInteractionReducedMotion();
  const lenis = useLenis();
  const seen = useSyncExternalStore(
    subscribeNoop,
    getSeenSnapshot,
    getServerSeenSnapshot
  );
  const [done, setDone] = useState(false);

  const visible =
    variant !== "none" && !reduced && !done && (showOnEveryLoad || !seen);

  useEffect(() => {
    if (!lenis) return;
    if (visible) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      lenis.start();
    };
  }, [lenis, visible]);

  const handleRevealStart = useCallback(() => {
    lenis?.start();
  }, [lenis]);

  const handleComplete = useCallback(() => {
    if (!showOnEveryLoad) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors
      }
    }
    lenis?.start();
    setDone(true);
  }, [lenis, showOnEveryLoad]);

  if (!visible) return null;

  if (variant === "curtain") {
    return (
      <CurtainPreloader
        theme={PRELOADER_CONFIG.curtainTheme}
        onRevealStart={handleRevealStart}
        onComplete={handleComplete}
      />
    );
  }

  if (variant === "pixel") {
    return (
      <PixelPreloader
        onRevealStart={handleRevealStart}
        onComplete={handleComplete}
      />
    );
  }

  if (variant === "hairline") {
    return (
      <HairlinePreloader
        onRevealStart={handleRevealStart}
        onComplete={handleComplete}
      />
    );
  }

  return (
    <WordmarkPreloader
      onRevealStart={handleRevealStart}
      onComplete={handleComplete}
    />
  );
}
