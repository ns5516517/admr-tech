"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { motion } from "motion/react";
import { FourPointStarIcon } from "@/components/social-icons";
import { VariableWeightText } from "@/components/variable-weight-text";
import type { BlogPost } from "@/lib/blog";

const EASE = [0.22, 1, 0.36, 1] as const;

export function BlogDetailBanner({ post }: { post: BlogPost }) {
  return (
    <section
      aria-labelledby="blog-detail-heading"
      className="dark relative isolate flex min-h-[clamp(22rem,42vw,34rem)] items-center overflow-x-clip overflow-y-hidden bg-background text-foreground"
    >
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
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="absolute inset-0 mask-[radial-gradient(ellipse_65%_80%_at_75%_25%,var(--foreground)_0%,transparent_75%)] bg-[repeating-linear-gradient(-45deg,transparent_0px,transparent_18px,color-mix(in_oklch,var(--foreground)_7%,transparent)_18px,color-mix(in_oklch,var(--foreground)_7%,transparent)_19px)]"
        />
      </div>

      <div className="container mx-auto flex flex-col items-center justify-center px-[clamp(0.75rem,2vw,1.5rem)] pt-[clamp(6.5rem,11vw,9.5rem)] pb-[clamp(3.25rem,6.5vw,5.75rem)] text-center">
        <div className="flex w-full flex-col items-center gap-[clamp(1rem,2.2vw,1.75rem)]">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/45 px-3.5 py-1.5 text-[10.5px] font-semibold tracking-[0.2em] text-foreground uppercase backdrop-blur-sm"
          >
            <FourPointStarIcon
              className="size-3 shrink-0 text-primary"
              aria-hidden="true"
            />
            {post.category} · Issue {post.issue}
          </motion.span>

          <div className="py-1">
            <motion.h1
              id="blog-detail-heading"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: EASE }}
              className="text-center font-display text-[clamp(2rem,5.2vw,4.35rem)] leading-[1.08] font-bold tracking-[-0.03em] text-foreground"
            >
              <VariableWeightText
                text={post.title}
                restWeight={780}
                activeWeight={200}
                className="text-center"
              />
              {post.titleAccent && (
                <>
                  {" "}
                  <span className="font-serif text-[1.06em] leading-[1.04] font-normal italic text-primary">
                    {post.titleAccent}
                  </span>
                </>
              )}
            </motion.h1>
          </div>

          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
            className="inline-flex flex-wrap items-center justify-center gap-x-[clamp(0.65rem,1.4vw,1rem)] gap-y-1.5 rounded-full border border-border bg-card/45 px-[clamp(0.95rem,1.8vw,1.35rem)] py-[clamp(0.45rem,0.8vw,0.6rem)] text-[clamp(0.75rem,0.95vw,0.875rem)] backdrop-blur-sm"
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
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:text-foreground"
            >
              <span
                className="size-1.5 rounded-full bg-foreground/70"
                aria-hidden="true"
              />
              Blog
            </Link>
            <span
              aria-current="page"
              className="inline-flex items-center gap-2 font-medium text-primary"
            >
              <span
                className="size-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              {post.category}
            </span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[12px] text-muted-foreground"
          >
            <span className="inline-flex items-center gap-2 font-medium text-foreground">
              <span className="relative size-6 overflow-hidden rounded-full border border-border/70">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  fill
                  sizes="24px"
                  className="object-cover object-top"
                />
              </span>
              {post.author.name}
            </span>
            <span aria-hidden="true" className="text-border">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="size-3.5 text-primary" aria-hidden="true" />
              {post.dateLabel}
            </span>
            <span aria-hidden="true" className="text-border">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 text-primary" aria-hidden="true" />
              {post.readTime}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
