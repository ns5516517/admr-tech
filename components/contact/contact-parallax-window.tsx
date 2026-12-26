"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

const TEAM_AVATARS = [
  { src: "/images/team-1.jpg", alt: "ADMR leadership member" },
  { src: "/images/team-2.jpg", alt: "ADMR leadership member" },
  { src: "/images/team-3.jpg", alt: "ADMR leadership member" },
  { src: "/images/team-4.jpg", alt: "ADMR leadership member" },
];

export function ContactParallaxWindow() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const topCardY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const bottomCardY = useTransform(scrollYProgress, [0, 1], [44, -22]);

  return (
    <section
      ref={sectionRef}
      aria-label="ADMR collaboration showcase"
      className="relative isolate h-[clamp(24rem,56vw,42rem)] w-full overflow-x-clip bg-secondary [clip-path:inset(0)]"
    >
      {/* Viewport-locked background image clipped strictly to this section window */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      >
        <Image
          src="/images/contact-window.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[50%_26%]"
        />
        <div className="dark absolute inset-0 bg-linear-to-b from-background/30 via-transparent to-background/45" />
      </div>

      {/* Moving foreground window content */}
      <div className="container relative mx-auto flex h-full flex-col justify-between px-[clamp(0.75rem,2vw,1.5rem)] py-[clamp(1.25rem,3.2vw,2.75rem)]">
        {/* Top-left floating card */}
        <motion.div
          style={{ y: topCardY }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-72 rounded-3xl border border-border/60 bg-card/95 p-[clamp(1.1rem,2vw,1.5rem)] text-card-foreground shadow-[0_20px_50px_-20px_color-mix(in_oklch,var(--foreground)_30%,transparent)] backdrop-blur-sm will-change-transform sm:max-w-80"
        >
          <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
            One Accountable Team
          </p>
          <p className="mt-1.5 font-display text-[clamp(1.05rem,1.6vw,1.3rem)] leading-[1.28] font-semibold tracking-[-0.02em] text-foreground">
            Real impact.{" "}
            <span className="font-serif text-[1.08em] font-normal italic text-primary">
              Real growth.
            </span>
          </p>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex -space-x-2.5">
              {TEAM_AVATARS.map((avatar, index) => (
                <div
                  key={avatar.src}
                  style={{ zIndex: TEAM_AVATARS.length - index }}
                  className="relative size-8 overflow-hidden rounded-full border-2 border-card bg-secondary"
                >
                  <Image
                    src={avatar.src}
                    alt={avatar.alt}
                    fill
                    sizes="32px"
                    className="object-cover object-top"
                  />
                </div>
              ))}
              <span className="relative z-10 inline-flex size-8 items-center justify-center rounded-full border-2 border-card bg-primary text-[11px] font-bold text-primary-foreground">
                6+
              </span>
            </div>
            <span className="text-[11.5px] leading-tight text-muted-foreground">
              Specialists across
              <br />
              every channel
            </span>
          </div>
        </motion.div>

        {/* Bottom-right floating card */}
        <motion.div
          style={{ y: bottomCardY }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          className="ml-auto max-w-68 rounded-3xl border border-border/60 bg-card/95 p-[clamp(1.1rem,2vw,1.5rem)] text-card-foreground shadow-[0_20px_50px_-20px_color-mix(in_oklch,var(--foreground)_30%,transparent)] backdrop-blur-sm will-change-transform sm:max-w-76"
        >
          <p className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Integrated Model
          </p>
          <p className="mt-1 font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-none font-bold tracking-[-0.035em] text-foreground">
            360°<span className="text-primary">.</span>
          </p>
          <p className="mt-2 text-[clamp(0.78rem,0.95vw,0.85rem)] leading-relaxed text-muted-foreground">
            Digital, TV, print, radio, outdoor, PR &amp; events — planned as one
            connected system.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
