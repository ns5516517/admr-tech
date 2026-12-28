import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CtaSection } from "@/components/homepage/cta-section";
import { Skeleton } from "@/components/skeleton";
import { ServiceCapabilities } from "@/components/verticals/service-capabilities";
import { ServiceExploreMore } from "@/components/verticals/service-explore-more";
import { ServiceFaqs } from "@/components/verticals/service-faqs";
import { ServiceGrowthPath } from "@/components/verticals/service-growth-path";
import { ServiceHero } from "@/components/verticals/service-hero";
import { ServiceMarquee } from "@/components/verticals/service-marquee";
import { ServiceOverview } from "@/components/verticals/service-overview";
import { ServiceProcess } from "@/components/verticals/service-process";
import { getVerticalBySlug, VERTICALS } from "@/lib/verticals";

export function generateStaticParams() {
  return VERTICALS.map((vertical) => ({ slug: vertical.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vertical = getVerticalBySlug(slug);
  if (!vertical) {
    return { title: "Vertical Not Found — ADMR Technologies" };
  }

  return {
    title: `${vertical.title} — ADMR Technologies`,
    description: vertical.description,
  };
}

function VerticalDetailFallback() {
  return (
    <>
      {/* 1. Hero skeleton */}
      <section
        aria-busy="true"
        aria-label="Loading vertical"
        className="dark relative isolate overflow-x-clip bg-background text-foreground"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-background"
        >
          <Image
            src="/images/hero-bg-hd.jpg"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/40 via-background/35 to-background/85" />
          <div className="absolute inset-0 mask-[radial-gradient(ellipse_65%_80%_at_75%_25%,var(--foreground)_0%,transparent_75%)] bg-[repeating-linear-gradient(-45deg,transparent_0px,transparent_18px,color-mix(in_oklch,var(--foreground)_7%,transparent)_18px,color-mix(in_oklch,var(--foreground)_7%,transparent)_19px)]" />
        </div>

        <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)] pt-[clamp(6.5rem,10vw,8.75rem)] pb-[clamp(3.25rem,6vw,5.25rem)]">
          <div className="mb-[clamp(1.75rem,3.5vw,2.75rem)] flex items-center gap-2 text-[11.5px] font-medium text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <Link href="/verticals" className="hover:text-foreground">
              Verticals
            </Link>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <Skeleton shape="line" width="5.5rem" height={12} />
          </div>

          <div className="grid grid-cols-1 items-center gap-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-7">
              <Skeleton shape="line" width="10rem" height={14} />
              <Skeleton
                shape="block"
                width="82%"
                height="clamp(5rem, 11vw, 9.5rem)"
                className="rounded-xl bg-foreground/10"
              />
              <Skeleton shape="line" width="72%" height={14} />
              <div className="flex gap-3 pt-2">
                <Skeleton shape="line" width="9.5rem" height={44} />
                <Skeleton shape="line" width="8.5rem" height={44} />
              </div>
            </div>
            <div className="lg:col-span-5">
              <Skeleton
                shape="block"
                width="100%"
                height="20rem"
                className="rounded-3xl bg-card/55"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Marquee band placeholder */}
      <div
        aria-hidden="true"
        className="h-[clamp(3.6rem,5.2vw,4.75rem)] w-full bg-primary"
      />

      {/* 3. Overview skeleton */}
      <section
        aria-hidden="true"
        className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)]"
      >
        <div className="container mx-auto flex flex-col gap-10 px-[clamp(0.75rem,2vw,1.5rem)]">
          <div className="grid gap-4 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <Skeleton shape="line" width="6rem" height={12} />
            </div>
            <div className="flex flex-col gap-3 md:col-span-9">
              <Skeleton shape="line" width="95%" height={26} />
              <Skeleton shape="line" width="82%" height={26} />
              <Skeleton shape="line" width="55%" height={26} />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton
                key={i}
                shape="block"
                width="100%"
                height="9.5rem"
                className="rounded-2xl"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Capabilities 4x3 grid skeleton */}
      <section
        aria-hidden="true"
        className="bg-secondary/55 py-[clamp(2.5rem,5.5vw,4.5rem)]"
      >
        <div className="container mx-auto flex flex-col gap-10 px-[clamp(0.75rem,2vw,1.5rem)]">
          <Skeleton shape="block" width="42%" height="5.5rem" />
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className="flex h-40 flex-col justify-between bg-background p-6"
              >
                <Skeleton shape="circle" width={22} height={22} />
                <div className="flex flex-col gap-2">
                  <Skeleton shape="line" width="70%" height={16} />
                  <Skeleton shape="line" width="92%" height={12} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Growth path canvas skeleton */}
      <section
        aria-hidden="true"
        className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)]"
      >
        <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
          <div className="hidden aspect-[1200/620] w-full lg:block">
            <Skeleton shape="block" width="32%" height="9rem" />
          </div>
          <div className="flex flex-col gap-4 lg:hidden">
            {Array.from({ length: 5 }, (_, i) => (
              <Skeleton
                key={i}
                shape="block"
                width="100%"
                height="6.5rem"
                className="rounded-2xl"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Process 5-step skeleton */}
      <section
        aria-hidden="true"
        className="bg-secondary/55 py-[clamp(2.5rem,5.5vw,4.5rem)]"
      >
        <div className="container mx-auto flex flex-col gap-10 px-[clamp(0.75rem,2vw,1.5rem)]">
          <Skeleton shape="line" width="36%" height={40} />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="flex flex-col gap-3">
                <Skeleton shape="circle" width={48} height={48} />
                <Skeleton shape="line" width="55%" height={16} />
                <Skeleton shape="line" width="90%" height={12} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQs skeleton */}
      <section
        aria-hidden="true"
        className="bg-background pt-[clamp(2.5rem,5.5vw,4.5rem)] pb-0"
      >
        <div className="container mx-auto grid grid-cols-1 gap-10 px-[clamp(0.75rem,2vw,1.5rem)] lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Skeleton shape="line" width="5rem" height={12} />
            <Skeleton shape="block" width="68%" height="5.5rem" />
            <Skeleton shape="line" width="80%" height={14} />
          </div>
          <div className="flex flex-col gap-3 lg:col-span-7">
            {Array.from({ length: 5 }, (_, i) => (
              <Skeleton
                key={i}
                shape="block"
                width="100%"
                height={i === 0 ? "6rem" : "3.75rem"}
                className="rounded-xl"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Explore more 5-card skeleton */}
      <section
        aria-hidden="true"
        className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)]"
      >
        <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
          <div className="mb-8 flex items-end justify-between border-t border-border/60 pt-[clamp(2.5rem,5.5vw,4.5rem)]">
            <Skeleton shape="line" width="32%" height={36} />
            <Skeleton shape="line" width="7rem" height={36} />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 5 }, (_, i) => (
              <Skeleton
                key={i}
                shape="block"
                width="100%"
                height="13.5rem"
                className="rounded-2xl"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

async function VerticalDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vertical = getVerticalBySlug(slug);
  if (!vertical) notFound();

  const others = VERTICALS.filter((item) => item.slug !== vertical.slug);

  return (
    <>
      <ServiceHero vertical={vertical} />
      <ServiceMarquee items={vertical.detail.marqueeItems} />
      <ServiceOverview detail={vertical.detail} />
      <ServiceCapabilities detail={vertical.detail} />
      <ServiceGrowthPath detail={vertical.detail} />
      <ServiceProcess detail={vertical.detail} />
      <ServiceFaqs faqs={vertical.detail.faqs} />
      <ServiceExploreMore others={others} />
    </>
  );
}

export default function VerticalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Suspense fallback={<VerticalDetailFallback />}>
        <VerticalDetailContent params={params} />
      </Suspense>
      <CtaSection />
    </>
  );
}
