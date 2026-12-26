import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Skeleton } from "@/components/skeleton";
import { VerticalDetailBanner } from "@/components/verticals/vertical-detail-banner";
import { VerticalDetailBody } from "@/components/verticals/vertical-detail-body";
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
      <section
        aria-busy="true"
        aria-label="Loading vertical"
        className="dark relative isolate flex min-h-[clamp(22rem,42vw,34rem)] items-center overflow-x-clip overflow-y-hidden bg-background text-foreground"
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
          <div className="absolute inset-0 bg-linear-to-b from-background/45 via-background/35 to-background/80" />
          <div className="absolute inset-0 mask-[radial-gradient(ellipse_65%_80%_at_75%_25%,var(--foreground)_0%,transparent_75%)] bg-[repeating-linear-gradient(-45deg,transparent_0px,transparent_18px,color-mix(in_oklch,var(--foreground)_7%,transparent)_18px,color-mix(in_oklch,var(--foreground)_7%,transparent)_19px)]" />
        </div>

        <div className="container mx-auto flex flex-col items-center justify-center px-[clamp(0.75rem,2vw,1.5rem)] pt-[clamp(6.5rem,11vw,9.5rem)] pb-[clamp(3.5rem,7vw,6.25rem)] text-center">
          <div className="flex w-full max-w-5xl flex-col items-center gap-[clamp(1.1rem,2.4vw,2rem)]">
            <Skeleton
              shape="line"
              width="7rem"
              height={29}
              className="border border-border/70 bg-card/45 backdrop-blur-sm"
            />

            <div className="flex w-full justify-center py-1">
              <Skeleton
                shape="block"
                width="min(100%, 34rem)"
                height="clamp(2rem,5.8vw,5rem)"
                className="rounded-md bg-foreground/10"
              />
            </div>

            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center justify-center gap-x-[clamp(0.65rem,1.4vw,1rem)] gap-y-1.5 rounded-full border border-border bg-card/45 px-[clamp(0.95rem,1.8vw,1.35rem)] py-[clamp(0.45rem,0.8vw,0.6rem)] text-[clamp(0.75rem,0.95vw,0.875rem)] backdrop-blur-sm"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:text-foreground"
              >
                <span
                  className="size-1.5 rounded-full bg-foreground/70"
                  aria-hidden="true"
                />
                Home
              </Link>
              <Link
                href="/verticals"
                className="inline-flex items-center gap-2 font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:text-foreground"
              >
                <span
                  className="size-1.5 rounded-full bg-foreground/70"
                  aria-hidden="true"
                />
                Verticals
              </Link>
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-2 font-medium text-primary"
              >
                <span className="size-1.5 rounded-full bg-primary" />
                <Skeleton
                  shape="line"
                  width="6rem"
                  height={12}
                  className="bg-primary/30"
                />
              </span>
            </nav>
          </div>
        </div>
      </section>

      <section
        aria-hidden="true"
        className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)]"
      >
        <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
          <div className="mx-auto flex max-w-4xl flex-col gap-5">
            <Skeleton shape="line" width="52%" height={28} />
            <Skeleton shape="line" width="100%" height={14} />
            <Skeleton shape="line" width="92%" height={14} />
            <Skeleton shape="line" width="68%" height={14} />
            <div className="pt-4 flex flex-col gap-3">
              <Skeleton shape="line" width="38%" height={20} />
              <Skeleton shape="line" width="96%" height={14} />
              <Skeleton shape="line" width="84%" height={14} />
            </div>
            <Skeleton
              shape="block"
              width="100%"
              height="clamp(14rem, 42vw, 28rem)"
              className="mt-4 rounded-[clamp(1rem,2vw,1.5rem)]"
            />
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

  return (
    <>
      <VerticalDetailBanner vertical={vertical} />
      <VerticalDetailBody vertical={vertical} />
    </>
  );
}

export default function VerticalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<VerticalDetailFallback />}>
      <VerticalDetailContent params={params} />
    </Suspense>
  );
}
