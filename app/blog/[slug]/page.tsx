import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BlogDetailBanner } from "@/components/blog/blog-detail-banner";
import { BlogDetailBody } from "@/components/blog/blog-detail-body";
import { Skeleton } from "@/components/skeleton";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found — ADMR Technologies" };
  }

  const fullTitle = post.titleAccent
    ? `${post.title} ${post.titleAccent}`
    : post.title;
  return {
    title: `${fullTitle} — ADMR Technologies`,
    description: post.excerpt,
  };
}

function BlogDetailFallback() {
  return (
    <>
      <section
        aria-busy="true"
        aria-label="Loading article"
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

        <div className="container mx-auto flex flex-col items-center justify-center px-[clamp(0.75rem,2vw,1.5rem)] pt-[clamp(6.5rem,11vw,9.5rem)] pb-[clamp(3.25rem,6.5vw,5.75rem)] text-center">
          <div className="flex w-full flex-col items-center gap-[clamp(1rem,2.2vw,1.75rem)]">
            <Skeleton
              shape="line"
              width="9rem"
              height={29}
              className="border border-border/70 bg-card/45 backdrop-blur-sm"
            />
            <Skeleton
              shape="block"
              width="72%"
              height="clamp(2.5rem,5.2vw,4.35rem)"
              className="rounded-md bg-foreground/10"
            />
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center justify-center gap-x-[clamp(0.65rem,1.4vw,1rem)] gap-y-1.5 rounded-full border border-border bg-card/45 px-[clamp(0.95rem,1.8vw,1.35rem)] py-[clamp(0.45rem,0.8vw,0.6rem)] text-[clamp(0.75rem,0.95vw,0.875rem)] backdrop-blur-sm"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-medium text-muted-foreground"
              >
                <span
                  className="size-1.5 rounded-full bg-foreground/70"
                  aria-hidden="true"
                />
                Home
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 font-medium text-muted-foreground"
              >
                <span
                  className="size-1.5 rounded-full bg-foreground/70"
                  aria-hidden="true"
                />
                Blog
              </Link>
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-2 font-medium text-primary"
              >
                <span className="size-1.5 rounded-full bg-primary" />
                <Skeleton
                  shape="line"
                  width="5.5rem"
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
          <div className="flex w-full flex-col gap-5">
            <Skeleton
              shape="block"
              width="100%"
              height="clamp(14rem, 32vw, 28rem)"
              className="rounded-[clamp(0.75rem,1.5vw,1.25rem)]"
            />
            <Skeleton shape="line" width="100%" height={14} />
            <Skeleton shape="line" width="92%" height={14} />
            <Skeleton shape="line" width="68%" height={14} />
            <div className="flex flex-col gap-3 pt-4">
              <Skeleton shape="line" width="42%" height={20} />
              <Skeleton shape="line" width="96%" height={14} />
              <Skeleton shape="line" width="84%" height={14} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

async function BlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const currentIndex = BLOG_POSTS.findIndex((item) => item.slug === post.slug);
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < BLOG_POSTS.length - 1
      ? BLOG_POSTS[currentIndex + 1]
      : null;

  const related = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(
    0,
    3
  );

  return (
    <>
      <BlogDetailBanner post={post} />
      <BlogDetailBody
        post={post}
        prevPost={prevPost}
        nextPost={nextPost}
        related={related}
      />
    </>
  );
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<BlogDetailFallback />}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
