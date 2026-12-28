"use client";

import { motion } from "motion/react";
import { FaqAccordion } from "@/components/faq-accordion";
import type { VerticalFaq } from "@/lib/verticals";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServiceFaqs({ faqs }: { faqs: VerticalFaq[] }) {
  return (
    <section
      aria-labelledby="service-faqs-heading"
      className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        <div className="grid grid-cols-1 gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12">
          {/* Left heading & direct help */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
              (05) FAQs
            </p>
            <h2
              id="service-faqs-heading"
              className="font-display text-[clamp(2.1rem,3.9vw,3.35rem)] leading-[1.06] font-semibold tracking-[-0.03em]"
            >
              Questions,
              <br />
              <span className="font-serif text-[1.06em] font-normal italic text-primary">
                answered.
              </span>
            </h2>
            <p className="max-w-xs text-[13.5px] leading-[1.65] text-muted-foreground">
              Something else on your mind? Call us on{" "}
              <a
                href="tel:+919998277782"
                className="font-semibold text-foreground transition-colors hover:text-primary"
              >
                +91 99982 77782
              </a>{" "}
              or write to{" "}
              <a
                href="mailto:support@admrtechnologies.com"
                className="font-semibold text-foreground transition-colors hover:text-primary"
              >
                support@admrtechnologies.com
              </a>
              .
            </p>
          </motion.div>

          {/* Right Hairline UI FaqAccordion */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
            className="lg:col-span-7"
          >
            <FaqAccordion
              variant="rows"
              type="single"
              defaultOpen={[0]}
              items={faqs.map((faq, idx) => ({
                id: `faq-${idx}`,
                question: faq.question,
                answer: faq.answer,
              }))}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
