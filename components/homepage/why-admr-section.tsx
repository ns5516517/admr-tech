"use client";

import {
  ArrowUpRight,
  Building2,
  ChartColumn,
  Database,
  Globe,
  Layers,
  RefreshCw,
  Target,
} from "lucide-react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { Card, CardContent } from "@/components/ui/card";

const EASE = [0.22, 1, 0.36, 1] as const;

const REASONS = [
  {
    number: "(01)",
    icon: Layers,
    title: "One-stop marketing",
    description: "All six verticals under one roof, one brief, one team.",
    mobileDesc: "Six verticals, one team.",
  },
  {
    number: "(02)",
    icon: Globe,
    title: "360° media approach",
    description: "Traditional and digital, integrated into one plan.",
    mobileDesc: "Traditional and digital, one plan.",
  },
  {
    number: "(03)",
    icon: Target,
    title: "Customised strategies",
    description: "Plans shaped around your objectives and audience.",
    mobileDesc: "Built around your goals.",
  },
  {
    number: "(04)",
    icon: Database,
    title: "Smarter media spends",
    description: "Optimised budgets and competitive advertising rates.",
    mobileDesc: "Optimised budgets and rates.",
  },
  {
    number: "(05)",
    icon: RefreshCw,
    title: "End-to-end execution",
    description: "From planning to monitoring and reporting.",
    mobileDesc: "Planning to reporting.",
  },
  {
    number: "(06)",
    icon: Building2,
    title: "Multi-industry expertise",
    description: "Real estate, education, automobile and hospitality.",
    mobileDesc: "Real estate to automobile.",
  },
  {
    number: "(07)",
    icon: ChartColumn,
    title: "Performance & transparency",
    description: "Structured reporting and measurable outcomes.",
    mobileDesc: "Measurable outcomes.",
  },
];

export function WhyAdmrSection() {
  const lenis = useLenis();

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el instanceof HTMLElement) {
      if (lenis) {
        lenis.scrollTo(el, { offset: -68, duration: 1.1 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="why-admr"
      className="bg-secondary/40 py-14 text-foreground sm:py-18 lg:py-22"
    >
      <div className="container mx-auto px-2.5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-8 space-y-3 sm:mb-10 lg:mb-12 lg:text-center"
        >
          <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
            (04) Why ADMR
          </p>
          <h2 className="font-display text-[2.25rem] leading-[1.03] font-semibold tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.5rem]">
            Why brands{" "}
            <span className="font-serif text-[1.08em] font-normal italic text-primary">
              choose
            </span>{" "}
            us
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {REASONS.map(
            ({ number, icon: Icon, title, description, mobileDesc }, idx) => (
              <motion.div
                key={number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE }}
              >
                <Card className="flex h-full flex-col gap-0 rounded-[20px] border border-border/70 bg-card p-4 py-4 shadow-none ring-0 transition-colors hover:border-primary/40 sm:rounded-3xl sm:p-6 sm:py-6 lg:p-7 lg:py-7">
                  <CardContent className="flex h-full flex-col justify-between gap-5 p-0 sm:gap-8">
                    <div className="flex items-start justify-between">
                      <Icon
                        className="hidden size-6 text-primary sm:block"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-semibold text-primary sm:text-xs sm:font-medium sm:text-muted-foreground">
                        {number}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-[15.5px] leading-snug font-semibold tracking-tight text-foreground sm:text-[17px] lg:text-[18px]">
                        {title}
                      </h3>
                      <p className="text-[12px] leading-relaxed text-muted-foreground sm:hidden">
                        {mobileDesc}
                      </p>
                      <p className="hidden text-[13px] leading-[1.55] text-muted-foreground sm:block">
                        {description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          )}

          {/* 8th CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.28, ease: EASE }}
          >
            <button
              type="button"
              onClick={scrollToContact}
              className="group flex h-full w-full cursor-pointer flex-col justify-between gap-5 rounded-[20px] bg-primary p-4 text-left text-primary-foreground transition-transform hover:-translate-y-0.5 sm:gap-8 sm:rounded-3xl sm:p-6 lg:p-7"
            >
              <div className="flex justify-end">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-card text-primary transition-transform group-hover:rotate-12 sm:size-10">
                  <ArrowUpRight className="size-4" strokeWidth={2} />
                </span>
              </div>
              <p className="font-display text-[16.5px] leading-[1.2] font-semibold tracking-tight sm:text-[19px] lg:text-[21px]">
                Let&apos;s talk about your brand
              </p>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
