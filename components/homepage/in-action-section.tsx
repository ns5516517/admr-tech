"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { Button } from "@/components/button";

const EASE = [0.22, 1, 0.36, 1] as const;

export function InActionSection() {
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
      id="in-action"
      className="bg-background py-14 text-foreground sm:py-18 lg:py-22"
    >
      <div className="container mx-auto px-2.5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between lg:mb-12"
        >
          <div className="space-y-3">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
              (05) In Action
            </p>
            <h2 className="font-display text-[2.25rem] leading-[1.03] font-semibold tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.5rem]">
              Ideas, brought to{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-primary">
                life.
              </span>
            </h2>
          </div>

          <div className="hidden sm:flex">
            <Button
              variant="dark"
              size="md"
              className="h-10 px-5 text-[12.5px] font-semibold"
              trailingIcon={<ArrowRight className="size-3.5" />}
              onClick={scrollToContact}
            >
              View all work
            </Button>
          </div>
        </motion.div>

        {/* Bento grid matched to exact PDF images and proportions */}
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Left column */}
          <div className="grid gap-4 lg:col-span-7 lg:gap-5">
            {/* Wide Event Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="group relative aspect-video overflow-hidden rounded-[22px] border border-border/50 bg-card sm:aspect-20/9 sm:rounded-3xl"
            >
              <Image
                src="/images/ecosystem-event-pdf.jpg"
                alt="Launches and corporate events staged end to end"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="dark absolute right-3 bottom-3 left-3 rounded-xl border border-border/30 bg-background/72 px-4 py-3 text-foreground backdrop-blur-md sm:right-auto sm:bottom-4 sm:left-4 sm:max-w-sm sm:rounded-2xl sm:px-5 sm:py-3.5">
                <p className="text-[9.5px] font-semibold tracking-[0.16em] text-primary uppercase sm:text-[10px]">
                  Event Management
                </p>
                <h3 className="mt-1 font-display text-[14.5px] leading-snug font-semibold sm:text-[16px]">
                  Launches and corporate events, staged end to end
                </h3>
              </div>
            </motion.div>

            {/* Bottom 2 cards */}
            <div className="grid grid-cols-2 gap-4 lg:gap-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
                className="group relative aspect-16/10 overflow-hidden rounded-[20px] border border-border/50 bg-card sm:aspect-video sm:rounded-3xl"
              >
                <Image
                  src="/images/ecosystem-pr-pdf.jpg"
                  alt="Public relations and earned media coverage"
                  fill
                  sizes="(max-width: 1024px) 50vw, 29vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="dark absolute right-2.5 bottom-2.5 left-2.5 rounded-xl border border-border/30 bg-background/72 px-3 py-2 text-foreground backdrop-blur-md sm:right-auto sm:bottom-3.5 sm:left-3.5 sm:rounded-2xl sm:px-4 sm:py-2.5">
                  <p className="text-[9px] font-semibold tracking-[0.15em] text-primary uppercase sm:text-[9.5px]">
                    Public Relations
                  </p>
                  <h3 className="mt-0.5 hidden font-display text-[13.5px] leading-snug font-semibold sm:block lg:text-[14.5px]">
                    Earned media that builds trust
                  </h3>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
                className="group relative aspect-16/10 overflow-hidden rounded-[20px] border border-border/50 bg-card sm:aspect-video sm:rounded-3xl"
              >
                <Image
                  src="/images/who-we-are-pdf.jpg"
                  alt="Brand strategy and creative identities"
                  fill
                  sizes="(max-width: 1024px) 50vw, 29vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="dark absolute right-2.5 bottom-2.5 left-2.5 rounded-xl border border-border/30 bg-background/72 px-3 py-2 text-foreground backdrop-blur-md sm:right-auto sm:bottom-3.5 sm:left-3.5 sm:rounded-2xl sm:px-4 sm:py-2.5">
                  <p className="text-[9px] font-semibold tracking-[0.15em] text-primary uppercase sm:text-[9.5px]">
                    Brand &amp; Creatives
                  </p>
                  <h3 className="mt-0.5 hidden font-display text-[13.5px] leading-snug font-semibold sm:block lg:text-[14.5px]">
                    Identities that stand apart
                  </h3>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right tall Influencer card — exact PDF artwork already contains social pills & 1.2M+ Views */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="group relative aspect-20/21 w-full overflow-hidden rounded-[22px] border border-border/50 bg-card sm:rounded-3xl lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-100 lg:self-stretch"
          >
            <Image
              src="/images/hero-creator-pdf.jpg"
              alt="Influencer marketing creator-led stories"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />

            <div className="dark absolute right-3 bottom-3 left-3 rounded-xl border border-border/30 bg-background/72 px-4 py-3 text-foreground backdrop-blur-md sm:right-4 sm:bottom-4 sm:left-4 sm:rounded-2xl sm:px-5 sm:py-3.5">
              <p className="text-[9.5px] font-semibold tracking-[0.16em] text-primary uppercase sm:text-[10px]">
                Influencer Marketing
              </p>
              <h3 className="mt-1 font-display text-[14.5px] leading-snug font-semibold sm:text-[16px]">
                Creator-led stories with real reach
              </h3>
            </div>
          </motion.div>
        </div>

        <div className="mt-6 sm:hidden">
          <Button
            variant="dark"
            size="lg"
            className="h-12 w-full text-[13.5px] font-semibold"
            trailingIcon={<ArrowRight className="size-3.5" />}
            onClick={scrollToContact}
          >
            View all work
          </Button>
        </div>
      </div>
    </section>
  );
}
