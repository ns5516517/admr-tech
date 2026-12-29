"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { Reveal } from "@/components/pixel-reveal";
import { FourPointStarIcon } from "@/components/social-icons";

const VERTICAL_BARS = [
  { code: "DM", label: "Digital Marketing", height: "34%" },
  { code: "BS", label: "Brand Strategy", height: "46%" },
  { code: "MP", label: "Media Planning", height: "58%" },
  { code: "PR", label: "Public Relations", height: "68%" },
  { code: "CI", label: "Celebrity & Influencer", height: "80%" },
  { code: "EM", label: "Event Management", height: "94%", highlight: true },
];

export function AboutBentoGrid() {
  return (
    <section
      aria-labelledby="about-bento-heading"
      className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        <div className="mb-[clamp(1.75rem,3vw,2.75rem)] space-y-2">
          <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase">
            Inside ADMR
          </p>
          <h2
            id="about-bento-heading"
            className="font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-foreground"
          >
            Built to move{" "}
            <span className="font-serif text-[1.08em] font-normal italic text-primary">
              every channel.
            </span>
          </h2>
        </div>

        {/* Asymmetric bento layout inspired by the reference, matched to ADMR tokens */}
        <div className="grid gap-[clamp(0.9rem,1.6vw,1.25rem)] lg:grid-cols-12">
          {/* Left column: tall editorial image + compact ecosystem bar */}
          <div className="flex flex-col gap-[clamp(0.9rem,1.6vw,1.25rem)] lg:col-span-5">
            <Reveal
              cellSize={64}
              corner="bottom-right"
              waveOrigin="top-left"
              delay={0}
              className="group flex-1 overflow-hidden rounded-3xl border border-border/50 bg-secondary"
            >
              <div className="relative aspect-4/3 h-full w-full lg:aspect-auto lg:min-h-104">
                <Image
                  src="/images/action-event.jpg"
                  alt="Live brand launch and corporate event produced by ADMR Technologies"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="dark absolute inset-0 bg-linear-to-t from-background/85 via-background/15 to-transparent"
                />
                <div className="dark absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3 text-foreground sm:right-5 sm:bottom-5 sm:left-5">
                  <div className="space-y-1">
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
                      In Action
                    </p>
                    <p className="font-display text-[clamp(1.1rem,1.7vw,1.45rem)] leading-tight font-semibold tracking-[-0.02em]">
                      Ideas brought to{" "}
                      <span className="font-serif font-normal italic text-primary">
                        life.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal
              cellSize={44}
              corner="bottom-left"
              waveOrigin="top-right"
              delay={120}
              className="overflow-hidden rounded-3xl border border-border/50 bg-card text-card-foreground"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 px-[clamp(1.15rem,2vw,1.5rem)] py-[clamp(1rem,1.6vw,1.25rem)]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <FourPointStarIcon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-display text-[13.5px] font-semibold text-foreground">
                      One accountable team
                    </p>
                    <p className="text-[12px] text-muted-foreground">
                      Six verticals · Four core sectors
                    </p>
                  </div>
                </div>

                <Link
                  href="/#ecosystem"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-foreground transition-colors hover:text-primary"
                >
                  Explore verticals
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right column: 2×2 asymmetric cards */}
          <div className="flex flex-col gap-[clamp(0.9rem,1.6vw,1.25rem)] lg:col-span-7">
            {/* Top row: Vision statement + dark highlights card */}
            <div className="grid gap-[clamp(0.9rem,1.6vw,1.25rem)] sm:grid-cols-12">
              <Reveal
                cellSize={58}
                corner="top-right"
                waveOrigin="bottom-left"
                delay={80}
                className="overflow-hidden rounded-3xl border border-border/50 bg-card text-card-foreground sm:col-span-7"
              >
                <div className="flex h-full flex-col justify-between gap-8 p-[clamp(1.35rem,2.6vw,2rem)]">
                  <Quote
                    className="size-7 fill-primary text-primary"
                    aria-hidden="true"
                  />
                  <p className="font-display text-[clamp(1.1rem,1.7vw,1.4rem)] leading-[1.35] font-medium tracking-[-0.015em] text-foreground">
                    To be the trusted integrated media &amp; marketing partner —
                    delivering{" "}
                    <span className="font-serif text-[1.08em] font-normal italic text-primary">
                      innovative ideas,
                    </span>{" "}
                    impactful communication and measurable results.
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px]">
                    <span className="font-semibold text-foreground">
                      Our Vision
                    </span>
                    <span className="text-muted-foreground">
                      ADMR Technologies
                    </span>
                  </div>
                </div>
              </Reveal>

              <Reveal
                cellSize={52}
                corner="bottom-right"
                waveOrigin="top-left"
                delay={150}
                className="overflow-hidden rounded-3xl border border-border/50 sm:col-span-5"
              >
                <div className="dark flex h-full flex-col justify-between gap-6 bg-background p-[clamp(1.35rem,2.4vw,1.85rem)] text-foreground">
                  <div className="space-y-1">
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-primary uppercase">
                      Integrated Model
                    </p>
                    <p className="font-display text-[clamp(1.15rem,1.6vw,1.35rem)] leading-snug font-semibold tracking-[-0.02em]">
                      Strategy first.
                      <br />
                      Zero silos.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-border/60 pt-4">
                    <div>
                      <p className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-none font-bold text-foreground">
                        06
                      </p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        Verticals
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-none font-bold text-primary">
                        360°
                      </p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        Media Mix
                      </p>
                    </div>
                  </div>

                  <p className="text-[11.5px] leading-relaxed text-muted-foreground">
                    Real Estate, Education, Hospitality &amp; Automobile.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Bottom row: Orange 6-vertical bar visual + 360 media image */}
            <div className="grid flex-1 gap-[clamp(0.9rem,1.6vw,1.25rem)] sm:grid-cols-12">
              <Reveal
                cellSize={54}
                corner="top-left"
                waveOrigin="bottom-right"
                delay={180}
                className="overflow-hidden rounded-3xl bg-primary text-primary-foreground sm:col-span-6"
              >
                <div className="flex h-full min-h-60 flex-col justify-between gap-5 p-[clamp(1.35rem,2.4vw,1.85rem)]">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-[clamp(1.6rem,2.6vw,2.15rem)] leading-none font-bold tracking-[-0.03em]">
                        6 Pillars
                      </p>
                      <p className="mt-1 text-[12px] text-primary-foreground/85">
                        One connected ecosystem
                      </p>
                    </div>
                    <span className="dark rounded-full bg-background/20 px-2.5 py-1 text-[10.5px] font-semibold tracking-wider text-primary-foreground uppercase">
                      Online + Offline
                    </span>
                  </div>

                  <div
                    aria-label="Six connected marketing verticals"
                    className="flex h-32 items-end gap-2"
                  >
                    {VERTICAL_BARS.map((bar) => (
                      <div
                        key={bar.code}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                      >
                        <div
                          style={{ height: bar.height }}
                          title={bar.label}
                          className={
                            bar.highlight
                              ? "dark w-full rounded-t-lg rounded-b-sm bg-background"
                              : "w-full rounded-t-lg rounded-b-sm bg-primary-foreground/95"
                          }
                        />
                        <span className="text-[10px] font-semibold tracking-wider text-primary-foreground/90">
                          {bar.code}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal
                cellSize={54}
                corner="bottom-left"
                waveOrigin="top-right"
                delay={220}
                className="group overflow-hidden rounded-3xl border border-border/50 bg-secondary sm:col-span-6"
              >
                <div className="relative h-full min-h-60 w-full">
                  <Image
                    src="/images/media-360.jpg"
                    alt="Integrated 360-degree digital and outdoor media campaigns"
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="dark absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent"
                  />
                  <p className="dark absolute right-4 bottom-4 left-4 font-display text-[13.5px] font-semibold text-foreground">
                    Online meets{" "}
                    <span className="font-serif font-normal italic text-primary">
                      offline.
                    </span>
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
