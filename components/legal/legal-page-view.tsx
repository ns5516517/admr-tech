"use client";

import { useEffect, useRef, useState } from "react";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useLenis } from "lenis/react";
import { Button } from "@/components/button";
import { FourPointStarIcon } from "@/components/social-icons";
import type { LegalDocument } from "@/lib/legal";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function LegalPageView({
  doc,
  sibling,
}: {
  doc: LegalDocument;
  sibling: { label: string; href: Route };
}) {
  const articleRef = useRef<HTMLDivElement>(null);
  const pillNavRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const lenis = useLenis();
  const [activeId, setActiveId] = useState(doc.sections[0]?.id ?? "");

  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ["start 140px", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = doc.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 }
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [doc.sections]);

  useEffect(() => {
    const el = pillNavRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (
        el.scrollWidth <= el.clientWidth ||
        Math.abs(e.deltaY) <= Math.abs(e.deltaX)
      ) {
        return;
      }
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    setActiveId(id);
    if (lenis) {
      lenis.scrollTo(target, { offset: -108, duration: 0.9 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Reading progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-40 h-0.5 origin-left bg-primary"
      />

      {/* Dark brand banner matching Contact & Vertical Detail pages */}
      <section
        aria-labelledby="legal-banner-heading"
        className="dark relative isolate flex min-h-[clamp(22rem,40vw,32rem)] items-center overflow-x-clip overflow-y-hidden bg-background text-foreground"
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
          <div className="flex max-w-4xl flex-col items-center gap-[clamp(1rem,2.2vw,1.75rem)]">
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
              {doc.eyebrow}
            </motion.span>

            <div className="overflow-hidden py-1">
              <motion.h1
                id="legal-banner-heading"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.05, ease: EASE }}
                className="font-display text-[clamp(2.4rem,6.2vw,5.25rem)] leading-[0.98] font-bold tracking-[-0.03em] text-foreground"
              >
                {doc.titleLead}{" "}
                <span className="font-serif text-[1.06em] leading-[0.95] font-normal italic text-primary">
                  {doc.titleAccent}
                </span>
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
              <span
                aria-current="page"
                className="inline-flex items-center gap-2 font-medium text-primary"
              >
                <span
                  className="size-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
                {doc.breadcrumb}
              </span>
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE }}
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] tracking-[0.08em] text-muted-foreground uppercase"
            >
              <span>Last updated: {doc.lastUpdated}</span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span>CIN U63111UW2026PTC259604</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main editorial reading layout */}
      <section className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground">
        <div
          ref={articleRef}
          className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]"
        >
          {/* Mobile/tablet horizontal quick-jump pills */}
          <nav
            ref={pillNavRef}
            aria-label="Jump to section"
            data-lenis-prevent
            className="mb-6 flex touch-pan-x gap-2 overflow-x-auto overscroll-x-contain pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden lg:hidden"
          >
            {doc.sections.map((section) => {
              const isActive = activeId === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollToSection(section.id)}
                  className={cn(
                    "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium whitespace-nowrap transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border/70 bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                  )}
                >
                  <span className="tabular-nums opacity-80">
                    {section.index}
                  </span>
                  <span>{section.title}</span>
                </button>
              );
            })}
          </nav>

          <div className="grid grid-cols-1 gap-[clamp(1.75rem,3.5vw,3.5rem)] lg:grid-cols-[17.5rem_minmax(0,1fr)] xl:grid-cols-[19rem_minmax(0,1fr)]">
            {/* Desktop sticky table of contents */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 flex flex-col gap-4">
                <div className="rounded-3xl border border-border/60 bg-card p-5">
                  <p className="mb-3.5 flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase">
                    <FileText className="size-3.5 shrink-0" aria-hidden="true" />
                    On this page
                  </p>
                  <nav
                    aria-label="Table of contents"
                    className="flex flex-col gap-0.5"
                  >
                    {doc.sections.map((section) => {
                      const isActive = activeId === section.id;
                      return (
                        <button
                          key={section.id}
                          type="button"
                          onClick={() => scrollToSection(section.id)}
                          className={cn(
                            "group relative flex cursor-pointer items-baseline gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] leading-snug transition-colors",
                            isActive
                              ? "font-semibold text-foreground"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="legal-toc-active"
                              transition={{
                                type: "spring",
                                stiffness: 320,
                                damping: 32,
                              }}
                              aria-hidden="true"
                              className="absolute inset-0 z-0 rounded-xl bg-secondary"
                            />
                          )}
                          <span
                            className={cn(
                              "relative z-10 text-[10.5px] font-semibold tabular-nums transition-colors",
                              isActive
                                ? "text-primary"
                                : "text-muted-foreground/70 group-hover:text-primary"
                            )}
                          >
                            {section.index}
                          </span>
                          <span className="relative z-10">{section.title}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="flex flex-col gap-3 rounded-3xl border border-border/60 bg-card p-5">
                  <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                    Need clarification on any clause or how we handle your data?
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      href="mailto:support@admrtechnologies.com"
                      className="inline-flex items-center gap-2 text-[12px] font-medium text-foreground transition-colors hover:text-primary"
                    >
                      <Mail
                        className="size-3.5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      support@admrtechnologies.com
                    </a>
                    <Link
                      href={sibling.href}
                      className="inline-flex items-center justify-between rounded-xl border border-border/70 bg-background px-3 py-2 text-[12px] font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <span>Read {sibling.label}</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right reading column */}
            <div className="flex min-w-0 flex-col gap-[clamp(1.25rem,2.5vw,1.75rem)]">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
                className="flex flex-col gap-3 rounded-3xl border border-border/60 bg-card p-[clamp(1.25rem,2.8vw,2rem)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase">
                    <FourPointStarIcon
                      className="size-3 shrink-0"
                      aria-hidden="true"
                    />
                    Overview
                  </span>
                  <span className="text-[11.5px] text-muted-foreground">
                    Effective {doc.effectiveDate}
                  </span>
                </div>
                <p className="max-w-3xl text-[clamp(0.95rem,1.1vw,1.05rem)] leading-[1.68] text-foreground">
                  {doc.summary}
                </p>
              </motion.div>

              {doc.sections.map((section, idx) => (
                <motion.section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: idx === 0 ? 0.08 : 0,
                    ease: EASE,
                  }}
                  className="scroll-mt-28 rounded-3xl border border-border/60 bg-card p-[clamp(1.25rem,2.8vw,2.25rem)]"
                >
                  <div className="mb-4 flex items-baseline gap-3 border-b border-border/60 pb-3.5">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-primary tabular-nums">
                      {section.index}
                    </span>
                    <h2
                      id={`${section.id}-heading`}
                      className="font-display text-[clamp(1.2rem,2vw,1.55rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-foreground"
                    >
                      {section.title}
                    </h2>
                  </div>

                  <div
                    className="typeset typeset-vertical max-w-none"
                    dangerouslySetInnerHTML={{ __html: section.contentHtml }}
                  />
                </motion.section>
              ))}

              {/* Bottom CTA & sibling document cross-link */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex flex-col justify-between gap-5 rounded-3xl border border-border/60 bg-secondary/70 p-[clamp(1.35rem,3vw,2.25rem)] sm:flex-row sm:items-center"
              >
                <div className="flex flex-col gap-1.5">
                  <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase">
                    Still have questions?
                  </p>
                  <h2 className="font-display text-[clamp(1.25rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] text-foreground">
                    Reach our team directly.
                  </h2>
                  <p className="text-[13.5px] text-muted-foreground">
                    We&apos;re happy to walk through our policies or execute a
                    custom NDA for your project.
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <Link
                    href={sibling.href}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-[12.5px] font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    {sibling.label}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  <Button
                    variant="primary"
                    size="md"
                    className="h-10 px-5 text-[12.5px] font-semibold"
                    trailingIcon={<ArrowRight className="size-3.5" />}
                    onClick={() => router.push("/contact")}
                  >
                    Contact us
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
