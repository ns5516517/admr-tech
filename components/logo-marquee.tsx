"use client";

import * as React from "react";

/* ─────────────────────────────────────────────────────────
 * LOGO MARQUEE: a quiet strip of logos that notices you
 *
 *   moving   logos drift past at a steady speed, fading out at
 *            both edges; a short set repeats until it fills the
 *            strip, so no gap ever passes
 *   hover    the strip eases to a stop instead of halting, the
 *            logo you point at stays bright and the rest dim
 *   leave    it eases back up to speed
 *   focus    if the logos are links, Tab visits each one once: the
 *            strip stops with that logo in view until focus leaves
 *
 * The speed is in pixels per second, so a longer strip doesn't
 * move faster. With reduced motion the logos simply sit in a row.
 * ───────────────────────────────────────────────────────── */

export interface LogoMarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The logos, each an image or an inline SVG with an accessible name, or a link around one. */
  logos: React.ReactNode[];
  /** Pixels per second. */
  speed?: number;
  /** Space between logos (px). */
  gap?: number;
  direction?: "left" | "right";
  /** Ease to a stop on hover. */
  pauseOnHover?: boolean;
}

const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (onChange: () => void) => {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const useReducedMotion = () =>
  React.useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);

export function LogoMarquee({ logos, speed = 100, gap = 56, direction = "left", pauseOnHover = true, className = "", ...props }: LogoMarqueeProps) {
  const reduced = useReducedMotion();
  const trackRef = React.useRef<HTMLDivElement>(null);
  const halfRef = React.useRef<HTMLUListElement>(null);
  const [sets, setSets] = React.useState(1);
  const animation = React.useRef<Animation | null>(null);
  const tween = React.useRef(0);

  // The strip is two equal halves and one loop moves by a half, so a half has to be at least as wide as what you see.
  React.useEffect(() => {
    const half = halfRef.current;
    const frame = trackRef.current?.parentElement;
    if (!half || !frame || !logos.length) return;
    const fit = () => {
      const one = half.offsetWidth / (half.childElementCount / logos.length);
      if (one > 0) setSets(Math.min(24, Math.max(1, Math.ceil(frame.clientWidth / one))));
    };
    const observer = new ResizeObserver(fit);
    observer.observe(frame);
    observer.observe(half);
    return () => observer.disconnect();
  }, [logos.length, reduced]);

  // One loop is exactly one half; its duration follows from the half's width and the speed.
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || reduced || !logos.length) return;
    const half = () => track.scrollWidth / 2;
    const keyframes = direction === "left" ? [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }] : [{ transform: "translateX(-50%)" }, { transform: "translateX(0)" }];
    const a = track.animate(keyframes, { duration: (half() / speed) * 1000, iterations: Infinity, easing: "linear" });
    animation.current = a;
    const observer = new ResizeObserver(() => a.effect?.updateTiming({ duration: (half() / speed) * 1000 }));
    observer.observe(track);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(tween.current);
      a.cancel();
      animation.current = null;
    };
  }, [speed, direction, reduced, logos.length]);

  // Ease the playback rate toward a target, so stopping and starting feel physical.
  const easeTo = (target: number) => {
    const a = animation.current;
    if (!a) return;
    cancelAnimationFrame(tween.current);
    const from = a.playbackRate;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 650);
      const eased = 1 - Math.pow(1 - t, 3);
      // Never below zero, or the strip would briefly run backwards.
      a.playbackRate = t < 1 ? Math.max(0, from + (target - from) * eased) : target;
      if (t < 1) tween.current = requestAnimationFrame(step);
    };
    tween.current = requestAnimationFrame(step);
  };

  // Links inside the copies still take a click, but Tab only visits the first set.
  React.useEffect(() => {
    trackRef.current?.querySelectorAll<HTMLElement>('[aria-hidden="true"] :is(a[href], button, [tabindex])').forEach((el) => {
      el.tabIndex = -1;
    });
  });

  // Tab can land on a logo that has drifted out of view, so stop there and bring it back.
  const hold = (event: React.FocusEvent<HTMLElement>) => {
    const a = animation.current;
    const half = halfRef.current;
    const logo = event.target.closest("li");
    if (!a || !half || !logo || !event.target.matches(":focus-visible")) return;
    cancelAnimationFrame(tween.current);
    a.playbackRate = 0;
    const centred = logo.offsetLeft - half.offsetLeft + (logo.offsetWidth - gap) / 2 - event.currentTarget.clientWidth / 2;
    const travelled = Math.min(1, Math.max(0, centred / half.offsetWidth));
    // A full loop is the start of the next one, which shows the other half.
    a.currentTime = Math.min(0.9999, direction === "left" ? travelled : 1 - travelled) * Number(a.effect?.getTiming().duration ?? 0);
  };

  // Only the very first set is read out; the rest are copies to fill the strip.
  const items = (copy: number) =>
    Array.from({ length: sets * logos.length }, (_, i) => (
      <li
        key={`${copy}-${i}`}
        aria-hidden={copy > 0 || i >= logos.length || undefined}
        className="flex shrink-0 items-center text-muted-foreground transition-[opacity,color,filter] duration-500 group-hover/marquee:opacity-35 hover:!opacity-100 hover:text-foreground"
        style={{ marginRight: gap }}
      >
        {logos[i % logos.length]}
      </li>
    ));

  if (reduced) {
    return (
      <div className={`w-full ${className}`} {...props}>
        <ul className="flex flex-wrap items-center justify-center gap-y-6" style={{ columnGap: gap }}>
          {logos.map((logo, i) => (
            <li key={i} className="flex items-center text-muted-foreground">
              {logo}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div
      className={`group/marquee w-full overflow-clip [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] has-[:focus-visible]:[mask-image:none] ${className}`}
      onPointerEnter={() => pauseOnHover && easeTo(0)}
      onPointerLeave={(event) => pauseOnHover && !event.currentTarget.querySelector(":focus-visible") && easeTo(1)}
      onFocus={hold}
      onBlur={() => easeTo(1)}
      {...props}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        <ul ref={halfRef} className="flex shrink-0 items-center">{items(0)}</ul>
        <ul aria-hidden="true" className="flex shrink-0 items-center">
          {items(1)}
        </ul>
      </div>
    </div>
  );
}
