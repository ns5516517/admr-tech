"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { Button } from "@/components/button";

const EASE = [0.22, 1, 0.36, 1] as const;

export type HeroMedia =
  | {
      type: "image";
      src: string;
      alt: string;
    }
  | {
      type: "video";
      src: string;
      alt: string;
      poster?: string;
    };

const DEFAULT_HERO_MEDIA: HeroMedia = {
  type: "image",
  src: "/images/hero-creator-pdf.jpg",
  alt: "Creator-led campaigns by ADMR Technologies",
};

export function HeroSection({
  media = DEFAULT_HERO_MEDIA,
}: {
  media?: HeroMedia;
} = {}) {
  const lenis = useLenis();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el instanceof HTMLElement) {
      if (lenis) {
        lenis.scrollTo(el, { offset: 0, duration: 1.1 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="hero"
      className="relative isolate overflow-x-clip bg-transparent"
    >
      {/* Exact PDF hero background image layer */}
      <div className="dark absolute inset-0 -z-10 bg-background">
        <Image
          src="/images/hero-bg-hd.jpg"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="container relative mx-auto px-2.5 pt-22 pb-5 sm:pt-28 sm:pb-6 lg:pt-30 lg:pb-7">
        <div className="relative grid items-center gap-8 md:grid-cols-12 md:gap-6 lg:min-h-135 lg:gap-8 xl:min-h-145">
          {/* Left column (dark theme tokens) */}
          <div className="dark flex flex-col justify-between text-foreground md:col-span-7">
            <div className="space-y-5 lg:space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="flex items-center gap-3"
              >
                <span
                  className="hidden h-px w-7 bg-primary sm:inline-block"
                  aria-hidden="true"
                />
                <p className="text-[10.5px] leading-snug font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
                  Integrated Marketing &amp; Communications Agency
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
                className="font-display text-[3rem] leading-[0.98] font-bold tracking-[-0.03em] sm:text-[3.5rem] md:text-[3.1rem] lg:text-[4.2rem] xl:text-[5rem] 2xl:text-[5.5rem]"
              >
                We move brands
                <br />
                <span className="font-serif text-[1.06em] leading-[0.95] font-normal italic text-primary">
                  forward.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
                className="max-w-125 text-[14px] leading-[1.6] text-muted-foreground sm:text-[15.5px] lg:text-[16.5px]"
              >
                Six verticals. One team. Complete marketing solutions — from the
                first idea to the last impression.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
                className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-3.5"
              >
                <Button
                  variant="primary"
                  size="lg"
                  className="h-12 w-full px-6 text-[13.5px] font-semibold sm:h-11.5 sm:w-auto lg:px-7"
                  trailingIcon={<ArrowRight className="size-3.5" />}
                  onClick={() => scrollTo("#ecosystem")}
                >
                  Explore our verticals
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 w-full border border-input bg-transparent px-6 text-[13.5px] font-medium text-foreground shadow-none ring-0 hover:bg-foreground/10 sm:h-11.5 sm:w-auto lg:px-7"
                  onClick={() => scrollTo("#contact")}
                >
                  Start a project
                </Button>
              </motion.div>
            </div>

            {/* Desktop/Tablet circular seal in normal flow BELOW buttons so it can NEVER overlap buttons or NOW LIVE card */}
            <div className="mt-6 hidden justify-end md:flex lg:mt-4 pr-2">
              <button
                type="button"
                onClick={() => scrollTo("#ecosystem")}
                aria-label="Explore six verticals"
                className="group relative flex size-24 cursor-pointer items-center justify-center rounded-full border border-input bg-transparent text-foreground transition-transform hover:scale-105 lg:size-27 xl:size-29"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="size-full animate-[spin_24s_linear_infinite] p-1.5 text-foreground/90 motion-reduce:animate-none"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="heroSealDesktop"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-current text-[8px] font-semibold tracking-[0.14em] uppercase">
                    <textPath
                      href="#heroSealDesktop"
                      textLength="220"
                      lengthAdjust="spacing"
                    >
                      ONE COMPANY • SIX VERTICALS • ONE VISION •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute inline-flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-12 lg:size-11">
                  <ArrowUpRight className="size-4" />
                </span>
              </button>
            </div>
          </div>

          {/* Right column: single media slot supporting either image or video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
            className="relative mx-auto mt-2 w-full max-w-90 md:col-span-5 md:mt-0 md:mr-0 md:ml-auto md:max-w-77.5 lg:max-w-86.25 xl:max-w-92.5"
          >
            <div className="dark relative aspect-720/1026 w-full overflow-hidden rounded-[22px] bg-background sm:rounded-[26px]">
              {media.type === "video" ? (
                <>
                  <video
                    ref={videoRef}
                    src={media.src}
                    poster={media.poster}
                    autoPlay
                    loop
                    muted={muted}
                    playsInline
                    preload="metadata"
                    aria-label={media.alt}
                    onPlay={() => setPaused(false)}
                    onPause={() => setPaused(true)}
                    className="size-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-background/55 to-transparent"
                  />
                  <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={paused ? "Play video" : "Pause video"}
                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-background/65 text-foreground backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                      {paused ? (
                        <Play className="size-3.5 translate-x-px" aria-hidden="true" />
                      ) : (
                        <Pause className="size-3.5" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={muted ? "Unmute video" : "Mute video"}
                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-background/65 text-foreground backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                      {muted ? (
                        <VolumeX className="size-3.5" aria-hidden="true" />
                      ) : (
                        <Volume2 className="size-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </>
              ) : (
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  preload
                  sizes="(max-width: 768px) 92vw, (max-width: 1024px) 38vw, 370px"
                  className="object-cover object-center"
                />
              )}
            </div>

            {/* Single white floating box — light tokens (not nested inside .dark) */}
            <div className="absolute bottom-4 left-3.5 z-10 max-w-54.5 rounded-[16px] bg-card px-4 py-3 text-card-foreground shadow-[0_14px_34px_rgba(0,0,0,0.28)] sm:max-w-56.25 md:-left-10 md:bottom-11 lg:-left-14 lg:bottom-14 lg:px-5 lg:py-3.5">
              <p className="text-[9.5px] font-semibold tracking-[0.14em] text-primary uppercase">
                Now Live
              </p>
              <p className="mt-1 font-display text-[13px] leading-[1.3] font-semibold text-foreground lg:text-[13.5px]">
                Creator-led campaigns
                <br />
                that people actually watch
              </p>
            </div>

            {/* Mobile circular seal: overlapping top-right corner of the image card */}
            <button
              type="button"
              onClick={() => scrollTo("#ecosystem")}
              aria-label="Explore six verticals"
              className="dark group absolute -top-7 -right-1 z-20 flex size-22 cursor-pointer items-center justify-center rounded-full border border-input bg-background/85 text-foreground backdrop-blur-sm transition-transform hover:scale-105 md:hidden"
            >
              <svg
                viewBox="0 0 100 100"
                className="size-full animate-[spin_24s_linear_infinite] p-1 text-foreground motion-reduce:animate-none"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="heroSealMobile"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="fill-current text-[8px] font-semibold tracking-[0.14em] uppercase">
                  <textPath
                    href="#heroSealMobile"
                    textLength="220"
                    lengthAdjust="spacing"
                  >
                    ONE COMPANY • SIX VERTICALS • ONE VISION •
                  </textPath>
                </text>
              </svg>
              <span className="absolute inline-flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-12">
                <ArrowUpRight className="size-4" />
              </span>
            </button>
          </motion.div>
        </div>

        {/* Bottom metadata bar */}
        <div className="dark mt-6 flex flex-col items-start justify-between gap-2 border-t border-border pt-4 text-[12.5px] text-muted-foreground sm:flex-row sm:items-center sm:text-[13.5px] lg:mt-8 lg:text-[14.5px]">
          <p>
            A unit of{" "}
            <strong className="font-semibold text-foreground">
              MONARCH INDIA
            </strong>{" "}
            —{" "}
            <span className="font-serif text-[1.2em] italic text-primary">
              connecting the means
            </span>
          </p>
          <button
            type="button"
            onClick={() => scrollTo("#who-we-are")}
            className="hidden cursor-pointer items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-foreground/85 uppercase transition-colors hover:text-foreground sm:inline-flex lg:text-[12px]"
          >
            Scroll
            <ArrowDown className="size-4 text-primary lg:size-4.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
