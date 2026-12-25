"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { Button } from "@/components/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type VerticalItem = {
  roman: string;
  title: string;
  description: string;
  image: string;
  chips: string[];
  tags: string[];
};

const VERTICALS: VerticalItem[] = [
  {
    roman: "(I)",
    title: "Digital Marketing",
    description:
      "Performance campaigns, lead generation, awareness and smart retargeting.",
    image: "/images/ecosystem-digital.jpg",
    chips: [
      "Google Ads",
      "Meta",
      "YouTube",
      "LinkedIn",
      "X",
      "Programmatic",
      "OTT",
      "Geofencing",
      "Taboola",
    ],
    tags: ["Performance", "Lead Gen", "Retargeting"],
  },
  {
    roman: "(II)",
    title: "Brand Strategy & Creatives",
    description:
      "Powerful brand stories through strategic thinking and compelling creative.",
    image: "/images/who-we-are-pdf.jpg",
    chips: [
      "Brand Identity",
      "Visual Systems",
      "Storytelling",
      "Art Direction",
      "Campaign Films",
      "Copywriting",
    ],
    tags: ["Positioning", "Design", "Films"],
  },
  {
    roman: "(III)",
    title: "Media Planning & Buying",
    description:
      "Planning and negotiation across TV, print, radio, outdoor, digital and cinema.",
    image: "/images/ecosystem-media-pdf.jpg",
    chips: [
      "Television",
      "Print",
      "Radio",
      "OOH & Hoardings",
      "Transit",
      "Cinema",
      "Programmatic",
    ],
    tags: ["TV & Print", "OOH", "Cinema"],
  },
  {
    roman: "(IV)",
    title: "Public Relations",
    description:
      "Press coverage, reputation building, media relations and brand communication.",
    image: "/images/ecosystem-pr-pdf.jpg",
    chips: [
      "Press Releases",
      "Media Relations",
      "Corporate PR",
      "Crisis Comms",
      "ORM",
      "Thought Leadership",
    ],
    tags: ["Media Coverage", "Corporate PR", "ORM"],
  },
  {
    roman: "(V)",
    title: "Celebrity & Influencer",
    description:
      "Connecting brands with creators and celebrities through endorsements and partnerships.",
    image: "/images/ecosystem-celebrity-pdf.jpg",
    chips: [
      "Creators",
      "Celebrities",
      "Reels & Shorts",
      "Endorsements",
      "UGC Campaigns",
      "Talent Mgmt",
    ],
    tags: ["Creators", "Endorsements", "Content"],
  },
  {
    roman: "(VI)",
    title: "Event Management",
    description:
      "Conceptualising, planning and executing events that leave a lasting brand impact.",
    image: "/images/ecosystem-event-pdf.jpg",
    chips: [
      "Product Launches",
      "Corporate Events",
      "Exhibitions",
      "Activations",
      "Conferences",
      "Stage Design",
    ],
    tags: ["Launches", "Activations", "Exhibitions"],
  },
];

function VerticalCard({
  vertical,
  onLearnMore,
}: {
  vertical: VerticalItem;
  onLearnMore: () => void;
}) {
  return (
    <Card className="group flex h-full flex-col gap-0 overflow-hidden rounded-[22px] border border-border/70 bg-card py-0 shadow-none ring-0 transition-colors duration-300 hover:border-primary/40 sm:rounded-3xl">
      {/* Flush media header: normal image at rest, chips fade in on card hover */}
      <div className="relative aspect-16/10 w-full overflow-hidden bg-accent/55">
        <Image
          src={vertical.image}
          alt={vertical.title}
          fill
          sizes="(max-width: 768px) 84vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-all duration-300 ease-out group-hover:scale-105 group-hover:opacity-0"
        />

        <div className="pointer-events-none absolute inset-0 flex flex-wrap content-center items-center justify-center gap-2 p-5 opacity-0 transition-opacity duration-300 ease-out group-hover:pointer-events-auto group-hover:opacity-100 sm:p-6">
          {vertical.chips.map((chip) => (
            <button
              key={chip}
              type="button"
              className="cursor-pointer rounded-full border border-border/70 bg-card px-3.5 py-1.5 text-[11px] font-medium text-muted-foreground transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:border-primary focus-visible:bg-primary focus-visible:text-primary-foreground focus-visible:outline-none"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Spacious card body */}
      <CardContent className="flex flex-1 flex-col justify-between gap-6 px-6 pt-5 pb-6 sm:px-7 sm:pt-6 sm:pb-7">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-display text-[12px] font-semibold text-primary">
              {vertical.roman}
            </span>
            <button
              type="button"
              onClick={onLearnMore}
              aria-label={`Learn more about ${vertical.title}`}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-transparent text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
            >
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <h3 className="font-display text-[19px] leading-snug font-semibold tracking-tight text-foreground sm:text-[21px]">
            {vertical.title}
          </h3>
          <p className="text-[13px] leading-[1.55] text-muted-foreground sm:text-[13.5px]">
            {vertical.description}
          </p>
        </div>

        <div className="hidden flex-wrap gap-2 pt-1 sm:flex">
          {vertical.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="h-auto rounded-full border-border/70 bg-secondary/45 px-3.5 py-1.5 text-[11px] font-medium text-muted-foreground"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function EcosystemSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(VERTICALS.length);
  const lenis = useLenis();

  useEffect(() => {
    if (!api) return;

    const handleSelect = () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap());
    };

    handleSelect();
    api.on("select", handleSelect);
    api.on("reInit", handleSelect);

    return () => {
      api.off("select", handleSelect);
      api.off("reInit", handleSelect);
    };
  }, [api]);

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

  return (
    <section
      id="ecosystem"
      className="overflow-x-clip bg-secondary/60 py-14 text-foreground sm:py-18 lg:py-22"
    >
      <div className="container mx-auto px-2.5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between lg:mb-12"
        >
          <div className="space-y-3">
            <p className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase sm:text-[11px]">
              (02) Our Ecosystem
            </p>
            <h2 className="font-display text-[2.25rem] leading-[1.03] font-semibold tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.5rem]">
              Six verticals.
              <br />
              One{" "}
              <span className="font-serif text-[1.08em] font-normal italic text-primary">
                vision.
              </span>
            </h2>
          </div>

          <div className="max-w-xs space-y-3.5 lg:max-w-sm">
            <p className="text-[13.5px] leading-relaxed text-muted-foreground sm:text-sm">
              A connected marketing ecosystem built to grow visibility,
              credibility and measurable business results.
            </p>
            <div className="hidden md:block">
              <Button
                variant="outline"
                size="md"
                className="h-9.5 border border-border/80 bg-card px-5 text-[12.5px] font-medium shadow-none hover:border-primary/50 hover:bg-card"
                trailingIcon={<ArrowRight className="size-3.5" />}
                onClick={() => scrollTo("#contact")}
              >
                View all services
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Mobile shadcn Carousel — edge-to-edge swipe with px-2.5 only at start and end */}
        <div className="md:hidden">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              containScroll: "trimSnaps",
              dragFree: false,
            }}
            className="-mx-2.5"
          >
            <CarouselContent className="ml-0 gap-4 pl-2.5">
              {VERTICALS.map((vertical, idx) => (
                <CarouselItem
                  key={vertical.title}
                  className={cn(
                    "basis-[84%] pl-0 sm:basis-[58%]",
                    idx === VERTICALS.length - 1 && "mr-2.5"
                  )}
                >
                  <VerticalCard
                    vertical={vertical}
                    onLearnMore={() => scrollTo("#contact")}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Swipe hint + live carousel dot indicator */}
          <div className="mt-5 flex items-center justify-between">
            <p className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground">
              Swipe to see all six
              <ArrowRight className="size-3.5 text-primary" />
            </p>
            <div className="flex items-center gap-1.5" aria-label="Slide pagination">
              {Array.from({ length: count }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => api?.scrollTo(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={cn(
                    "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                    current === idx ? "w-5 bg-primary" : "w-1.5 bg-border"
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tablet & Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {VERTICALS.map((vertical, idx) => (
            <motion.div
              key={vertical.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE }}
            >
              <VerticalCard
                vertical={vertical}
                onLearnMore={() => scrollTo("#contact")}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
