"use client";

import { useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Button } from "@/components/button";
import { PixelReveal, type PixelCorner } from "@/components/pixel-reveal";
import { FourPointStarIcon } from "@/components/social-icons";

type ProcessStep = {
  id: string;
  roman: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  alt: string;
  corner: PixelCorner;
  waveOrigin: PixelCorner;
};

const SHARED_DESCRIPTION =
  "Analyze operations to uncover the most impactful AI opportunities.";

const SHARED_BULLETS = [
  "Identify growth and efficiency gaps fast",
  "Data-driven insights instead of guesswork",
  "Understand ROI before implementation",
];

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discover",
    roman: "(I)",
    title: "Discover",
    description: SHARED_DESCRIPTION,
    bullets: SHARED_BULLETS,
    image: "/images/process-1.jpg",
    alt: "Discover phase editorial studio illustration",
    corner: "bottom-right",
    waveOrigin: "top-left",
  },
  {
    id: "design",
    roman: "(II)",
    title: "Design",
    description: SHARED_DESCRIPTION,
    bullets: SHARED_BULLETS,
    image: "/images/process-2.jpg",
    alt: "Design phase editorial studio illustration",
    corner: "bottom-left",
    waveOrigin: "top-right",
  },
  {
    id: "build",
    roman: "(III)",
    title: "Build",
    description: SHARED_DESCRIPTION,
    bullets: SHARED_BULLETS,
    image: "/images/process-3.jpg",
    alt: "Build phase editorial studio illustration",
    corner: "top-right",
    waveOrigin: "bottom-left",
  },
  {
    id: "optimize",
    roman: "(IV)",
    title: "Optimize",
    description: SHARED_DESCRIPTION,
    bullets: SHARED_BULLETS,
    image: "/images/process-4.jpg",
    alt: "Optimize phase editorial studio illustration",
    corner: "top-left",
    waveOrigin: "bottom-right",
  },
];

function StackedProcessCard({
  step,
  index,
  total,
  progress,
}: {
  step: ProcessStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const router = useRouter();
  const start = total > 1 ? index / (total - 1) : 0;
  const targetScale = 1 - (total - 1 - index) * 0.022;
  const scale = useTransform(progress, [start * 0.85, 1], [1, targetScale]);

  return (
    <article
      style={{
        top: `calc(var(--process-stack-base, 5.25rem) + ${index * 14}px)`,
        zIndex: index + 1,
      }}
      className="sticky"
    >
      <motion.div
        style={{ scale }}
        className="origin-top will-change-transform"
      >
        <div className="group rounded-3xl border border-border/50 bg-card p-[clamp(1.25rem,2.6vw,2.25rem)] text-card-foreground shadow-[0_14px_40px_-20px_color-mix(in_oklch,var(--foreground)_16%,transparent)] transition-[border-color] duration-300 hover:border-primary/35">
          <div className="grid grid-cols-1 items-center gap-[clamp(1.5rem,3vw,2.75rem)] lg:grid-cols-12">
            {/* Left content column */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-5 lg:col-span-6">
              <span className="font-display text-[clamp(1.05rem,1.4vw,1.3rem)] font-bold tracking-[-0.02em] text-foreground tabular-nums sm:pt-1">
                {step.roman}
              </span>

              <div className="flex flex-col gap-[clamp(1.1rem,2vw,1.6rem)]">
                <div className="space-y-2.5">
                  <h3 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.1] font-bold tracking-[-0.025em] text-foreground">
                    {step.title}
                  </h3>
                  <p className="max-w-md text-[clamp(0.875rem,1vw,0.95rem)] leading-[1.6] text-muted-foreground">
                    {step.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="h-px w-full border-t border-dashed border-border/75"
                />

                <ul className="space-y-3">
                  {step.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[clamp(0.84rem,0.98vw,0.92rem)] leading-snug text-foreground/90"
                    >
                      <FourPointStarIcon
                        className="mt-0.5 size-3.5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1">
                  <Button
                    variant="primary"
                    size="lg"
                    className="h-11 px-6 text-[13px] font-semibold"
                    trailingIcon={<ArrowUpRight className="size-4" />}
                    onClick={() => router.push("/contact")}
                  >
                    Contact us today
                  </Button>
                </div>
              </div>
            </div>

            {/* Right editorial image with PixelReveal */}
            <div className="lg:col-span-6">
              <PixelReveal
                cellSize={56}
                corner={step.corner}
                waveOrigin={step.waveOrigin}
                maskClassName="bg-card"
                duration={560}
                stagger={480}
                amount={0.35}
                className="rounded-2xl border border-border/50 bg-secondary"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(min-width: 1024px) 44vw, 100vw"
                    className="object-cover object-center transition-[filter,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[scale,filter] group-hover:scale-[1.04]"
                  />
                </div>
              </PixelReveal>
            </div>
          </div>
        </div>
      </motion.div>
    </article>
  );
}

export function VerticalsProcessSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start 110px", "end end"],
  });

  return (
    <section
      id="process"
      aria-label="Our process"
      className="bg-background pt-[clamp(2.5rem,5.5vw,4.5rem)] pb-0 text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        <div
          ref={stackRef}
          className="flex flex-col gap-[clamp(1.25rem,2.6vw,2rem)] [--process-stack-base:5.25rem] lg:[--process-stack-base:6.5rem]"
        >
          {PROCESS_STEPS.map((step, index) => (
            <StackedProcessCard
              key={step.id}
              step={step}
              index={index}
              total={PROCESS_STEPS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
