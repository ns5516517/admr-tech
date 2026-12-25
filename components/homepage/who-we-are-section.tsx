"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useLenis } from "lenis/react";
import { Button } from "@/components/button";
import { Badge } from "@/components/ui/badge";

const EASE = [0.22, 1, 0.36, 1] as const;

const PILLARS = [
  {
    number: "01",
    title: "Strategy first",
    description: "Every campaign starts with your business goal.",
  },
  {
    number: "02",
    title: "Creative that converts",
    description: "Ideas built to be remembered — and measured.",
  },
  {
    number: "03",
    title: "Flawless execution",
    description: "One accountable team, start to finish.",
  },
];

type Segment = {
  text: string;
  accent?: boolean;
};

const STATEMENT_SEGMENTS: Segment[] = [
  {
    text: "An integrated media & marketing company that helps brands ",
  },
  {
    text: "reach the right audience,",
    accent: true,
  },
  {
    text: " make every rupee of spend work harder, and build an identity people remember.",
  },
];

const STATEMENT_WORDS = STATEMENT_SEGMENTS.flatMap((segment) => {
  const parts = segment.text.split(/(\s+)/);
  return parts
    .filter((part) => part.length > 0)
    .map((part) => ({
      text: part,
      isSpace: /^\s+$/.test(part),
      accent: Boolean(segment.accent),
    }));
});

const TOTAL_CHARS = STATEMENT_WORDS.reduce(
  (sum, word) => sum + (word.isSpace ? 0 : Array.from(word.text).length),
  0
);

function ScrollChar({
  char,
  accent,
  progress,
  range,
}: {
  char: string;
  accent: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={
        accent ? "font-serif font-normal italic text-primary" : "text-foreground"
      }
    >
      {char}
    </motion.span>
  );
}

export function WhoWeAreSection() {
  const lenis = useLenis();
  const statementRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ["start 0.88", "end 0.42"],
  });

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el instanceof HTMLElement) {
      if (lenis) {
        lenis.scrollTo(el, { offset: -68, duration: 1.1 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  let charCursor = 0;

  return (
    <section
      id="who-we-are"
      className="bg-background py-14 text-foreground sm:py-18 lg:py-22"
    >
      <div className="container mx-auto px-2.5">
        {/* Top statement */}
        <div className="grid gap-4 pb-10 md:grid-cols-12 md:gap-8 lg:pb-14">
          <div className="md:col-span-3 md:pt-2">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
              (01) Who We Are
            </p>
          </div>

          <h2
            ref={statementRef}
            className="font-display text-[1.55rem] leading-[1.24] font-medium tracking-tight sm:text-[1.9rem] md:col-span-9 lg:text-[2.3rem] xl:text-[2.5rem]"
          >
            <span className="sr-only">
              An integrated media &amp; marketing company that helps brands
              reach the right audience, make every rupee of spend work harder,
              and build an identity people remember.
            </span>
            <span aria-hidden="true">
              {STATEMENT_WORDS.map((word, wIdx) => {
                if (word.isSpace) {
                  return <span key={wIdx}> </span>;
                }
                const chars = Array.from(word.text);
                return (
                  <span key={wIdx} className="inline-block whitespace-nowrap">
                    {chars.map((char, cIdx) => {
                      const idx = charCursor++;
                      const start = idx / TOTAL_CHARS;
                      const end = Math.min(1, start + 1 / TOTAL_CHARS + 0.04);
                      return (
                        <ScrollChar
                          key={cIdx}
                          char={char}
                          accent={word.accent}
                          progress={scrollYProgress}
                          range={[start, end]}
                        />
                      );
                    })}
                  </span>
                );
              })}
            </span>
          </h2>
        </div>

        {/* Bottom visual + pillars */}
        <div className="grid items-center gap-7 md:grid-cols-12 md:gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative aspect-16/10 overflow-hidden rounded-[22px] border border-border/50 bg-card sm:rounded-3xl md:col-span-6"
          >
            <Image
              src="/images/who-we-are-pdf.jpg"
              alt="ADMR Technologies — Brand Strategy, Creative Design, Campaign Planning and Brand Identity"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4">
              <Badge className="dark h-auto rounded-full border border-border/40 bg-background/85 px-4 py-1.5 text-[9.5px] font-semibold tracking-[0.16em] text-foreground uppercase backdrop-blur-md sm:px-4.5 sm:py-2 sm:text-[10px]">
                One Roof · Six Verticals
              </Badge>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="space-y-6 md:col-span-6 lg:space-y-7"
          >
            <div className="divide-y divide-border/50 border-y border-border/50">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="flex items-start gap-4 py-4 sm:gap-5 sm:py-5"
                >
                  <span className="mt-0.5 font-display text-[11px] font-semibold text-primary sm:text-xs">
                    {pillar.number}
                  </span>
                  <div className="space-y-0.5">
                    <h3 className="font-display text-[15px] font-semibold text-foreground sm:text-base lg:text-[17px]">
                      {pillar.title}
                    </h3>
                    <p className="text-[13px] text-muted-foreground sm:text-sm">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <Button
                variant="dark"
                size="lg"
                className="h-12 w-full px-6 text-[13px] font-semibold sm:h-10.5 sm:w-auto"
                trailingIcon={<ArrowRight className="size-3.5" />}
                onClick={() => scrollTo("#ecosystem")}
              >
                More about ADMR
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
