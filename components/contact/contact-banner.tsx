"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ContactBanner() {
  return (
    <section
      aria-labelledby="contact-banner-heading"
      className="dark relative isolate flex min-h-[clamp(22rem,42vw,34rem)] items-center overflow-x-clip overflow-y-hidden bg-background text-foreground"
    >
      {/* Shared dark brand atmosphere from the hero/CTA theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-background"
      >
        <Image
          src="/images/hero-bg-hd.jpg"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/45 via-background/35 to-background/80" />
        {/* Subtle diagonal hairline texture using existing foreground token */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="absolute inset-0 mask-[radial-gradient(ellipse_65%_80%_at_75%_25%,var(--foreground)_0%,transparent_75%)] bg-[repeating-linear-gradient(-45deg,transparent_0px,transparent_18px,color-mix(in_oklch,var(--foreground)_7%,transparent)_18px,color-mix(in_oklch,var(--foreground)_7%,transparent)_19px)]"
        />
      </div>

      <div className="container mx-auto flex flex-col items-center justify-center px-[clamp(0.75rem,2vw,1.5rem)] pt-[clamp(6.5rem,11vw,9.5rem)] pb-[clamp(3.5rem,7vw,6.25rem)] text-center">
        <div className="flex flex-col items-center gap-[clamp(1.25rem,2.6vw,2.25rem)]">
          <div className="overflow-hidden py-1">
            <motion.h1
              id="contact-banner-heading"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="font-display text-[clamp(2.6rem,7vw,5.75rem)] leading-[0.98] font-bold tracking-[-0.03em] text-foreground"
            >
              Let&apos;s{" "}
              <span className="font-serif text-[1.06em] leading-[0.95] font-normal italic text-primary">
                collaborate.
              </span>
            </motion.h1>
          </div>

          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
            className="inline-flex items-center gap-[clamp(0.65rem,1.4vw,1rem)] rounded-full border border-border bg-card/45 px-[clamp(0.95rem,1.8vw,1.35rem)] py-[clamp(0.45rem,0.8vw,0.6rem)] text-[clamp(0.75rem,0.95vw,0.875rem)] backdrop-blur-sm"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:text-foreground"
            >
              <span
                className="size-1.5 rounded-full bg-foreground/70"
                aria-hidden="true"
              />
              Home
            </Link>
            <span
              aria-current="page"
              className="inline-flex items-center gap-2 font-medium text-primary"
            >
              <span
                className="size-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              Contact
            </span>
          </motion.nav>
        </div>
      </div>
    </section>
  );
}
