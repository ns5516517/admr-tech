"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { LogoMarquee } from "@/components/logo-marquee";

const EASE = [0.22, 1, 0.36, 1] as const;

const CLIENTS = [
  {
    name: "DLF",
    src: "/images/clients/dlf.png",
    width: 241,
    height: 89,
    imgClass: "h-9 w-auto sm:h-10",
  },
  {
    name: "LODHA",
    src: "/images/clients/lodha.png",
    width: 312,
    height: 56,
    imgClass: "h-6 w-auto sm:h-7",
  },
  {
    name: "Prestige Group",
    src: "/images/clients/prestige.png",
    width: 208,
    height: 256,
    imgClass: "h-13 w-auto sm:h-15",
  },
  {
    name: "CHANDAK",
    src: "/images/clients/chandak.png",
    width: 288,
    height: 104,
    imgClass: "h-10 w-auto sm:h-11",
  },
  {
    name: "Piramal",
    src: "/images/clients/piramal.png",
    width: 304,
    height: 144,
    imgClass: "h-11 w-auto sm:h-12",
  },
  {
    name: "Reliaable Developers",
    src: "/images/clients/reliaable-developers.png",
    width: 272,
    height: 129,
    imgClass: "h-10 w-auto sm:h-11",
  },
];

export function ClientsSection() {
  return (
    <section
      id="clients"
      className="bg-background py-14 text-foreground sm:py-18 lg:py-22"
    >
      <div className="container mx-auto px-2.5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between lg:mb-12"
        >
          <div className="space-y-3">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
              (07) Our Clients
            </p>
            <h2 className="font-display text-[2.25rem] leading-[1.03] font-semibold tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.5rem]">
              Trusted by brands that
              <br />
              <span className="font-serif text-[1.08em] font-normal italic text-primary">
                build India.
              </span>
            </h2>
          </div>

          <p className="hidden max-w-65 text-right text-[12.5px] leading-relaxed text-muted-foreground md:block lg:text-[13px]">
            Some of India&apos;s most respected developers trust ADMR with their
            brand.
          </p>
        </motion.div>

        <LogoMarquee
          speed={100}
          gap={16}
          logos={CLIENTS.map((client) => (
            <div
              key={client.name}
              className="flex h-22 min-w-44 items-center justify-center rounded-2xl border border-border/70 bg-card px-7 transition-colors hover:border-primary/40 sm:h-24 sm:min-w-50 sm:px-8"
            >
              <Image
                src={client.src}
                alt={client.name}
                width={client.width}
                height={client.height}
                className={client.imgClass}
              />
              <span className="sr-only">{client.name}</span>
            </div>
          ))}
        />
      </div>
    </section>
  );
}
