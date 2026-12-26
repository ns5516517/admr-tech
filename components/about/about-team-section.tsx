"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLenis } from "lenis/react";
import { PixelReveal, type PixelCorner } from "@/components/pixel-reveal";
import { FourPointStarIcon, LinkedinIcon } from "@/components/social-icons";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type TeamMember = {
  id: string;
  index: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  tags: string[];
  image: string;
  alt: string;
  corner: PixelCorner;
  waveOrigin: PixelCorner;
};

// Placeholder leadership profiles — update names, roles, and bios with your real team details.
const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "rohan-kulkarni",
    index: "01",
    name: "Rohan Kulkarni",
    role: "Founder & Managing Director",
    department: "Leadership",
    bio: "Guides ADMR's integrated model across six verticals — aligning commercial goals, media efficiency, and creative accountability under one roof.",
    tags: ["Strategy", "Growth"],
    image: "/images/team-1.jpg",
    alt: "Portrait of Rohan Kulkarni, Founder and Managing Director",
    corner: "bottom-right",
    waveOrigin: "top-left",
  },
  {
    id: "ananya-mehta",
    index: "02",
    name: "Ananya Mehta",
    role: "Director, Brand Strategy & Creatives",
    department: "Brand & Creative",
    bio: "Turns market insight into sharp positioning, distinctive visual systems, and campaign storytelling built to be remembered and measured.",
    tags: ["Positioning", "Design"],
    image: "/images/team-2.jpg",
    alt: "Portrait of Ananya Mehta, Director of Brand Strategy and Creatives",
    corner: "bottom-left",
    waveOrigin: "top-right",
  },
  {
    id: "kabir-nair",
    index: "03",
    name: "Kabir Nair",
    role: "Head of Digital & Media Planning",
    department: "Digital & 360° Media",
    bio: "Connects performance marketing with high-impact TV, print, radio, and OOH buys — making every rupee of media spend work harder together.",
    tags: ["Performance", "Media Buying"],
    image: "/images/team-3.jpg",
    alt: "Portrait of Kabir Nair, Head of Digital and Media Planning",
    corner: "top-right",
    waveOrigin: "bottom-left",
  },
  {
    id: "meera-deshmukh",
    index: "04",
    name: "Meera Deshmukh",
    role: "Head of PR, Influencer & Events",
    department: "PR, Creators & Events",
    bio: "Builds lasting brand credibility through earned media, high-trust creator partnerships, and large-format launches staged end to end.",
    tags: ["Public Relations", "Events"],
    image: "/images/team-4.jpg",
    alt: "Portrait of Meera Deshmukh, Head of PR, Influencer and Events",
    corner: "top-left",
    waveOrigin: "bottom-right",
  },
];

function StackingTeamCard({
  member,
  index,
  total,
  isActive,
  progress,
  cardRef,
}: {
  member: TeamMember;
  index: number;
  total: number;
  isActive: boolean;
  progress: MotionValue<number>;
  cardRef: (el: HTMLElement | null) => void;
}) {
  const start = total > 1 ? index / (total - 1) : 0;
  const targetScale = 1 - (total - 1 - index) * 0.025;
  const scale = useTransform(progress, [start * 0.85, 1], [1, targetScale]);

  return (
    <article
      ref={cardRef}
      style={{
        top: `calc(var(--team-stack-base, 5.25rem) + ${index * 16}px)`,
        zIndex: index + 1,
      }}
      className="sticky"
    >
      <motion.div
        style={{ scale }}
        className="origin-top will-change-transform"
      >
        <PixelReveal
          cellSize={58}
          corner={member.corner}
          waveOrigin={member.waveOrigin}
          duration={580}
          stagger={500}
          amount={0.3}
          className={cn(
            "group rounded-3xl border bg-card text-card-foreground shadow-[0_14px_40px_-18px_color-mix(in_oklch,var(--foreground)_16%,transparent)] transition-[border-color] duration-300",
            isActive
              ? "border-primary/35"
              : "border-border/50 hover:border-primary/35"
          )}
        >
          <div className="grid grid-cols-1 sm:grid-cols-12">
            {/* Text half (includes compact native 3:4 portrait on mobile only) */}
            <div className="flex flex-col justify-between gap-5 p-5 sm:col-span-7 sm:gap-8 sm:p-[clamp(1.5rem,2.8vw,2.25rem)]">
              <div className="space-y-3.5 sm:space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                    <span className="text-primary tabular-nums">
                      {member.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px w-4 bg-border"
                    />
                    {member.department}
                  </span>

                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  />
                </div>

                <div className="flex items-center gap-4 sm:block">
                  {/* Compact native 3:4 portrait on mobile so cards stay sleek with zero face cropping */}
                  <div className="relative aspect-3/4 w-20 shrink-0 overflow-hidden rounded-2xl border border-border/50 bg-secondary sm:hidden">
                    <Image
                      src={member.image}
                      alt={member.alt}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-display text-[clamp(1.3rem,2.4vw,1.95rem)] leading-[1.1] font-bold tracking-tight text-foreground">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-[12.5px] font-medium text-primary sm:text-[13px]">
                      {member.role}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-5">
                <p className="text-[clamp(0.84rem,1vw,0.92rem)] leading-[1.6] text-muted-foreground">
                  {member.bio}
                </p>

                <div className="flex items-center justify-between gap-3 border-t border-border/50 pt-3.5 sm:pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {member.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border/60 bg-background px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <LinkedinIcon className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Full-bleed portrait half on sm+ screens */}
            <div className="relative hidden overflow-hidden bg-secondary sm:col-span-5 sm:block sm:min-h-84">
              <Image
                src={member.image}
                alt={member.alt}
                fill
                sizes="(min-width: 1024px) 24vw, 42vw"
                className="object-cover object-[50%_20%] grayscale-28 transition-[filter,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[scale,filter] group-hover:scale-[1.045] group-hover:grayscale-0"
              />
            </div>
          </div>
        </PixelReveal>
      </motion.div>
    </article>
  );
}

export function AboutTeamSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const lenis = useLenis();

  const { scrollYProgress } = useScroll({
    target: cardsRef,
    offset: ["start 120px", "end end"],
  });
  const progressScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Sync the active leader index directly with stack scroll progress.
  useEffect(() => {
    const last = TEAM_MEMBERS.length - 1;
    return scrollYProgress.on("change", (latest) => {
      const next = Math.min(last, Math.max(0, Math.round(latest * last)));
      setActiveIndex((prev) => (prev === next ? prev : next));
    });
  }, [scrollYProgress]);

  const scrollToCard = (index: number) => {
    const container = cardsRef.current;
    if (!container) return;
    setActiveIndex(index);

    const style = window.getComputedStyle(container);
    const gap = Number.parseFloat(style.rowGap || style.gap) || 0;
    const baseTop = container.getBoundingClientRect().top + window.scrollY;
    let offset = 0;
    for (let i = 0; i < index; i++) {
      offset += (cardRefs.current[i]?.offsetHeight ?? 0) + gap;
    }
    const target = Math.max(0, baseTop + offset - (112 + index * 16));

    if (lenis) {
      lenis.scrollTo(target, { duration: 1 });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  return (
    <section
      id="team"
      aria-labelledby="about-team-heading"
      className="border-t border-border/50 bg-background py-[clamp(3.5rem,7.5vw,6.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        <div className="grid items-start gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12">
          {/* Left sticky editorial rail */}
          <div className="flex min-w-0 flex-col gap-[clamp(1.5rem,2.8vw,2.25rem)] lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="space-y-4"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.2em] text-foreground uppercase">
                <FourPointStarIcon
                  className="size-3 shrink-0 text-primary"
                  aria-hidden="true"
                />
                Team Members
              </span>

              <h2
                id="about-team-heading"
                className="font-display text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-foreground"
              >
                People behind the{" "}
                <span className="font-serif text-[1.08em] font-normal italic text-primary">
                  momentum.
                </span>
              </h2>

              <p className="max-w-md text-[clamp(0.875rem,1.05vw,0.96rem)] leading-[1.65] text-muted-foreground">
                One senior leadership group guiding all six verticals — so
                strategy, creative, media, and execution move together without
                hand-off friction.
              </p>
            </motion.div>

            {/* Scroll-synced interactive roster with live progress rail */}
            <div className="relative hidden pl-5 lg:block">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 w-px bg-border/60"
              />
              <motion.div
                aria-hidden="true"
                style={{ scaleY: progressScaleY }}
                className="absolute top-2 bottom-2 left-0 w-px origin-top bg-primary"
              />

              <ul className="space-y-1.5" aria-label="Team leadership roster">
                {TEAM_MEMBERS.map((member, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <li key={member.id}>
                      <button
                        type="button"
                        onClick={() => scrollToCard(index)}
                        className={cn(
                          "relative isolate flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                          isActive
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="team-roster-active"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 34,
                            }}
                            className="absolute inset-0 z-0 rounded-2xl border border-border/60 bg-card"
                          />
                        )}
                        <span className="relative z-10 flex items-baseline gap-3">
                          <span
                            className={cn(
                              "text-[11px] font-semibold tracking-wider tabular-nums transition-colors",
                              isActive
                                ? "text-primary"
                                : "text-muted-foreground/70"
                            )}
                          >
                            {member.index}
                          </span>
                          <span className="font-display text-[15px] font-semibold tracking-[-0.015em]">
                            {member.name}
                          </span>
                        </span>
                        <span className="relative z-10 text-[11px] font-medium text-muted-foreground">
                          {member.department}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right sticky stacking deck of split team cards */}
          <div
            ref={cardsRef}
            className="flex min-w-0 flex-col gap-[clamp(1.75rem,3.5vw,3rem)] pb-[clamp(2rem,4vw,4rem)] [--team-stack-base:5.25rem] lg:col-span-7 lg:[--team-stack-base:7rem]"
          >
            {TEAM_MEMBERS.map((member, index) => (
              <StackingTeamCard
                key={member.id}
                member={member}
                index={index}
                total={TEAM_MEMBERS.length}
                isActive={activeIndex === index}
                progress={scrollYProgress}
                cardRef={(el) => {
                  cardRefs.current[index] = el;
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
