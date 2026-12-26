"use client";

import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { PixelReveal, type PixelCorner } from "@/components/pixel-reveal";
import { FourPointStarIcon } from "@/components/social-icons";

const EASE = [0.22, 1, 0.36, 1] as const;

type Office = {
  id: string;
  index: string;
  type: string;
  city: string;
  addressLines: string[];
  phone: string;
  phoneHref: string;
  email: string;
  mapsHref: string;
  image: string;
  alt: string;
  corner: PixelCorner;
  waveOrigin: PixelCorner;
};

const OFFICES: Office[] = [
  {
    id: "noida",
    index: "01",
    type: "Corporate Office",
    city: "Noida",
    addressLines: [
      "Anthurium, Tower A, Floor 12A,",
      "Unit No. 04, Sector 73,",
      "Noida – 201307, Uttar Pradesh, India",
    ],
    phone: "+91 99982 77782",
    phoneHref: "tel:+919998277782",
    email: "support@admrtechnologies.com",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Anthurium+Tower+A+Sector+73+Noida+201307",
    image: "/images/who-we-are-office.jpg",
    alt: "ADMR Technologies Corporate Office workspace overlooking the city",
    corner: "bottom-right",
    waveOrigin: "top-left",
  },
  {
    id: "ghaziabad",
    index: "02",
    type: "Registered Office",
    city: "Ghaziabad",
    addressLines: [
      "H-3171, 30th Floor,",
      "Gaur Siddhartham, Siddharth Vihar,",
      "Ghaziabad – 201009, Uttar Pradesh, India",
    ],
    phone: "+91 99982 77782",
    phoneHref: "tel:+919998277782",
    email: "support@admrtechnologies.com",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Gaur+Siddhartham+Siddharth+Vihar+Ghaziabad+201009",
    image: "/images/sector-real-estate.jpg",
    alt: "Contemporary high-rise skyline representing ADMR Technologies Registered Office in Ghaziabad",
    corner: "bottom-left",
    waveOrigin: "top-right",
  },
];

export function ContactOfficesSection() {
  return (
    <section
      id="offices"
      aria-labelledby="contact-offices-heading"
      className="bg-background py-[clamp(2.25rem,4.5vw,4.25rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mb-[clamp(1.5rem,3vw,2.5rem)] h-px w-full origin-left bg-border/60"
        />

        <div className="grid items-start gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12">
          {/* Left sticky editorial heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-28 lg:col-span-4 lg:self-start"
          >
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border/70 bg-card px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.2em] text-foreground uppercase">
              <FourPointStarIcon
                className="size-3 shrink-0 text-primary"
                aria-hidden="true"
              />
              Our Offices
            </span>

            <h2
              id="contact-offices-heading"
              className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-foreground"
            >
              Where ideas take{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-primary">
                shape.
              </span>
            </h2>

            <p className="max-w-sm text-[clamp(0.875rem,1.02vw,0.95rem)] leading-[1.65] text-muted-foreground">
              Meet our team in Delhi NCR — across both our corporate workspace
              in Noida and registered office in Ghaziabad.
            </p>

            <div className="flex items-center gap-2 pt-1 text-[11.5px] font-medium tracking-[0.14em] text-muted-foreground uppercase">
              <MapPin className="size-3.5 text-primary" aria-hidden="true" />
              <span>02 Locations · Uttar Pradesh, India</span>
            </div>
          </motion.div>

          {/* Right editorial office rows */}
          <div className="min-w-0 divide-y divide-border/50 lg:col-span-8">
            {OFFICES.map((office, index) => (
              <motion.article
                key={office.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: EASE,
                }}
                className="group grid grid-cols-1 gap-[clamp(1.25rem,2.6vw,2.25rem)] py-[clamp(1.5rem,3vw,2.5rem)] first:pt-0 last:pb-0 sm:grid-cols-12 sm:items-center"
              >
                {/* Office photo with PixelReveal */}
                <PixelReveal
                  cellSize={52}
                  corner={office.corner}
                  waveOrigin={office.waveOrigin}
                  duration={540}
                  stagger={460}
                  amount={0.35}
                  className="rounded-2xl border border-border/50 bg-secondary sm:col-span-5"
                >
                  <div className="relative aspect-16/10 w-full overflow-hidden">
                    <Image
                      src={office.image}
                      alt={office.alt}
                      fill
                      sizes="(min-width: 1024px) 28vw, (min-width: 640px) 42vw, 100vw"
                      className="object-cover object-center transition-[filter,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[scale,filter] group-hover:scale-[1.045]"
                    />
                  </div>
                </PixelReveal>

                {/* Office details */}
                <div className="flex min-w-0 flex-col justify-between gap-5 sm:col-span-7 sm:border-l sm:border-border/50 sm:pl-[clamp(1.25rem,2.6vw,2.25rem)]">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                      <span className="text-primary tabular-nums">
                        {office.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px w-4 bg-border"
                      />
                      <span>{office.type}</span>
                    </div>

                    <h3 className="font-display text-[clamp(1.45rem,2.2vw,1.9rem)] leading-[1.1] font-bold tracking-[-0.025em] text-foreground">
                      {office.city}
                    </h3>

                    <address className="not-italic text-[clamp(0.84rem,0.98vw,0.92rem)] leading-relaxed text-muted-foreground">
                      {office.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-border/60 pt-4">
                    <div className="space-y-1 text-[13px]">
                      <a
                        href={office.phoneHref}
                        className="flex items-center gap-2 font-medium text-foreground transition-colors hover:text-primary"
                      >
                        <Phone
                          className="size-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        {office.phone}
                      </a>
                      <a
                        href={`mailto:${office.email}`}
                        className="flex items-center gap-2 break-all text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <Mail
                          className="size-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        {office.email}
                      </a>
                    </div>

                    <a
                      href={office.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border/60 bg-card px-4 py-2 text-[12px] font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      Get directions
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
