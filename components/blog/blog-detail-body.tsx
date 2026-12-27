"use client";

import { useRef } from "react";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { BlogSidebar } from "@/components/blog/blog-sidebar";
import { PixelReveal, type PixelCorner } from "@/components/pixel-reveal";
import { FourPointStarIcon } from "@/components/social-icons";
import type { BlogPost } from "@/lib/blog";

const EASE = [0.22, 1, 0.36, 1] as const;

const CORNERS: { corner: PixelCorner; waveOrigin: PixelCorner }[] = [
  { corner: "bottom-right", waveOrigin: "top-left" },
  { corner: "bottom-left", waveOrigin: "top-right" },
  { corner: "top-right", waveOrigin: "bottom-left" },
];

export function BlogDetailBody({
  post,
  prevPost,
  nextPost,
  related,
}: {
  post: BlogPost;
  prevPost: BlogPost | null;
  nextPost: BlogPost | null;
  related: BlogPost[];
}) {
  const articleRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ["start 140px", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-40 h-[2px] origin-left bg-primary"
      />

      <section
        aria-label={`${post.title} article content`}
        className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
      >
        <div
          ref={articleRef}
          className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]"
        >
          <div className="grid grid-cols-1 gap-[clamp(1.75rem,3vw,2.75rem)] lg:grid-cols-12">
            {/* Left column: article data */}
            <div className="flex min-w-0 flex-col gap-[clamp(2rem,4vw,3rem)] lg:col-span-8 xl:col-span-9">
            {/* Raw backend HTML (including inline images & figures) styled via shadcn/typeset.
                Sanitize server-side before rendering when wired to a live CMS. */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="typeset typeset-vertical max-w-none"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />

            {/* Tags & back link */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-border/70 bg-card px-3 py-1 text-[11.5px] font-medium text-muted-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-foreground transition-colors hover:text-primary"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                Back to Blog
              </Link>
            </div>

            {/* Author card */}
            <div className="flex flex-col gap-4 rounded-3xl border border-border/60 bg-card p-[clamp(1.25rem,2.6vw,1.75rem)] sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <div className="relative size-13 shrink-0 overflow-hidden rounded-full border border-border/70 bg-secondary">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    sizes="52px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10.5px] font-semibold tracking-[0.18em] text-primary uppercase">
                    Written by
                  </span>
                  <p className="font-display text-[17px] leading-tight font-semibold text-foreground">
                    {post.author.name}
                  </p>
                  <p className="text-[12.5px] text-muted-foreground">
                    {post.author.role} · ADMR Technologies
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 text-[12px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Work with us
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Previous / Next article navigation */}
            {(prevPost || nextPost) && (
              <nav
                aria-label="Article pagination"
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {prevPost ? (
                  <Link
                    href={`/blog/${prevPost.slug}` as Route}
                    className="group flex items-center gap-3.5 rounded-3xl border border-border/60 bg-card p-4 transition-[border-color] duration-300 hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-secondary">
                      <Image
                        src={prevPost.image}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover object-center transition-[filter,scale] duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold tracking-[0.14em] text-muted-foreground uppercase transition-colors group-hover:text-primary">
                        <ArrowLeft
                          className="size-3 transition-[translate] duration-300 group-hover:-translate-x-0.5"
                          aria-hidden="true"
                        />
                        Previous
                      </span>
                      <span className="line-clamp-2 font-display text-[14.5px] leading-snug font-semibold text-foreground transition-colors group-hover:text-primary">
                        {prevPost.title}
                        {prevPost.titleAccent ? ` ${prevPost.titleAccent}` : ""}
                      </span>
                    </div>
                  </Link>
                ) : (
                  <span className="hidden sm:block" aria-hidden="true" />
                )}

                {nextPost ? (
                  <Link
                    href={`/blog/${nextPost.slug}` as Route}
                    className="group flex items-center justify-end gap-3.5 rounded-3xl border border-border/60 bg-card p-4 text-right transition-[border-color] duration-300 hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  >
                    <div className="flex min-w-0 flex-col items-end gap-1">
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold tracking-[0.14em] text-muted-foreground uppercase transition-colors group-hover:text-primary">
                        Next
                        <ArrowRight
                          className="size-3 transition-[translate] duration-300 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="line-clamp-2 font-display text-[14.5px] leading-snug font-semibold text-foreground transition-colors group-hover:text-primary">
                        {nextPost.title}
                        {nextPost.titleAccent ? ` ${nextPost.titleAccent}` : ""}
                      </span>
                    </div>
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-secondary">
                      <Image
                        src={nextPost.image}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover object-center transition-[filter,scale] duration-500 group-hover:scale-105"
                      />
                    </div>
                  </Link>
                ) : (
                  <span className="hidden sm:block" aria-hidden="true" />
                )}
              </nav>
            )}

            {/* Related posts */}
            {related.length > 0 && (
              <div className="flex flex-col gap-5 border-t border-border/60 pt-[clamp(1.75rem,3.5vw,2.5rem)]">
                <div className="flex items-end justify-between gap-4">
                  <h2 className="font-display text-[clamp(1.35rem,2.2vw,1.75rem)] font-semibold tracking-[-0.025em] text-foreground">
                    More{" "}
                    <span className="font-serif font-normal italic text-primary">
                      stories.
                    </span>
                  </h2>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-muted-foreground transition-colors hover:text-primary"
                  >
                    View all
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {related.map((item, idx) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}` as Route}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-[border-color] duration-300 hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                    >
                      <PixelReveal
                        cellSize={40}
                        corner={CORNERS[idx % CORNERS.length].corner}
                        waveOrigin={CORNERS[idx % CORNERS.length].waveOrigin}
                        maskClassName="bg-card"
                        duration={500}
                        stagger={380}
                        amount={0.25}
                        className="bg-secondary"
                      >
                        <div className="relative aspect-16/10 w-full overflow-hidden bg-secondary">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="(min-width: 640px) 280px, 100vw"
                            className="object-cover object-center transition-[filter,scale] duration-500 group-hover:scale-[1.05]"
                          />
                        </div>
                      </PixelReveal>
                      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                        <div className="flex flex-col gap-1.5">
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-[0.14em] text-primary uppercase">
                            <FourPointStarIcon
                              className="size-2.5 shrink-0"
                              aria-hidden="true"
                            />
                            {item.category}
                          </span>
                          <h3 className="line-clamp-2 font-display text-[15px] leading-snug font-semibold text-foreground transition-colors group-hover:text-primary">
                            {item.title}
                            {item.titleAccent ? ` ${item.titleAccent}` : ""}
                          </h3>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                          <Clock
                            className="size-3 text-primary"
                            aria-hidden="true"
                          />
                          {item.readTime}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            </div>

            {/* Right sticky sidebar: same layout, read-only categories & no search */}
            <BlogSidebar
              categories={[post.category]}
              highlightCategory={post.category}
            />
          </div>
        </div>
      </section>
    </>
  );
}
