"use client";

import { useRef } from "react";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { BlogSidebar } from "@/components/blog/blog-sidebar";
import { Button } from "@/components/button";
import { Pagination } from "@/components/pagination";
import { PixelReveal, type PixelCorner } from "@/components/pixel-reveal";
import { FourPointStarIcon } from "@/components/social-icons";
import { useQueryParams } from "@/hooks/use-query-params";
import type { BlogPost } from "@/lib/blog";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const CORNERS: { corner: PixelCorner; waveOrigin: PixelCorner }[] = [
  { corner: "bottom-right", waveOrigin: "top-left" },
  { corner: "bottom-left", waveOrigin: "top-right" },
  { corner: "top-right", waveOrigin: "bottom-left" },
  { corner: "top-left", waveOrigin: "bottom-right" },
];

function AuthorRow({ author }: { author: BlogPost["author"] }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <div className="relative size-8 shrink-0 overflow-hidden rounded-full border border-border/70 bg-secondary">
        <Image
          src={author.avatar}
          alt={author.name}
          fill
          sizes="32px"
          className="object-cover object-top"
        />
      </div>
      <div className="min-w-0">
        <p className="truncate text-[12.5px] leading-tight font-semibold text-foreground">
          {author.name}
        </p>
        <p className="truncate text-[11px] leading-tight text-muted-foreground">
          {author.role}
        </p>
      </div>
    </div>
  );
}

export interface BlogFeedProps {
  featuredPost: BlogPost | null;
  posts: BlogPost[];
  totalCount: number;
  page: number;
  pageCount: number;
}

export function BlogFeed({
  featuredPost,
  posts,
  totalCount,
  page,
  pageCount,
}: BlogFeedProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const { get, set, clear, buildHref, isPending } = useQueryParams();
  const activeCategory = get("category");
  const activeTag = get("tag");
  const activeQuery = get("q");
  const hasFilters = Boolean(activeCategory || activeTag || activeQuery);

  const scrollToListingTop = () => {
    const target = sectionRef.current;
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 0.75 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const hrefFor = (nextPage: number) =>
    buildHref({ page: nextPage === 1 ? null : nextPage });

  return (
    <section
      ref={sectionRef}
      id="blog-listing"
      aria-label="Blog articles"
      className="scroll-mt-20 bg-background py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div
        className={cn(
          "container mx-auto flex flex-col gap-[clamp(1.75rem,3.5vw,2.75rem)] px-[clamp(0.75rem,2vw,1.5rem)] transition-opacity duration-200",
          isPending && "opacity-75"
        )}
      >
        {/* Featured asymmetric magazine lead (unfiltered page 1) */}
        <AnimatePresence mode="wait">
          {featuredPost && (
            <motion.div
              key={featuredPost.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <Link
                href={`/blog/${featuredPost.slug}` as Route}
                aria-label={`Read featured article: ${featuredPost.title} ${featuredPost.titleAccent ?? ""}`}
                className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-border/60 bg-card transition-[border-color,box-shadow] duration-300 hover:border-primary/45 hover:shadow-[0_20px_48px_-26px_color-mix(in_oklch,var(--foreground)_20%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 lg:grid-cols-12"
              >
                <PixelReveal
                  cellSize={58}
                  corner="bottom-right"
                  waveOrigin="top-left"
                  maskClassName="bg-card"
                  duration={580}
                  stagger={460}
                  amount={0.2}
                  className="bg-secondary lg:col-span-7"
                >
                  <div className="relative aspect-16/10 w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-96">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover object-center transition-[filter,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/90 px-3.5 py-1.5 text-[10.5px] font-semibold tracking-[0.16em] text-foreground uppercase backdrop-blur-sm">
                      <Sparkles
                        className="size-3 text-primary"
                        aria-hidden="true"
                      />
                      Featured · Issue {featuredPost.issue}
                    </div>
                  </div>
                </PixelReveal>

                <div className="flex flex-col justify-between gap-6 p-[clamp(1.35rem,3vw,2.75rem)] lg:col-span-5">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
                      <span className="inline-flex items-center gap-1.5 text-primary">
                        <FourPointStarIcon
                          className="size-2.5 shrink-0"
                          aria-hidden="true"
                        />
                        {featuredPost.category}
                      </span>
                      <span aria-hidden="true" className="text-border">
                        ·
                      </span>
                      <span className="text-muted-foreground">
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <h2 className="font-display text-[clamp(1.65rem,2.9vw,2.55rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-foreground transition-colors duration-300 group-hover:text-primary">
                      {featuredPost.title}{" "}
                      {featuredPost.titleAccent && (
                        <span className="font-serif text-[1.08em] font-normal italic text-primary">
                          {featuredPost.titleAccent}
                        </span>
                      )}
                    </h2>

                    <p className="text-[clamp(0.9rem,1.02vw,0.98rem)] leading-[1.68] text-muted-foreground">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-5">
                    <AuthorRow author={featuredPost.author} />
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[12px] font-semibold text-primary-foreground transition-transform duration-300 group-hover:translate-x-0.5">
                      Read story
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main 2-column feed + sticky editorial sidebar */}
        <div className="grid grid-cols-1 gap-[clamp(1.75rem,3vw,2.75rem)] lg:grid-cols-12">
          <div className="flex min-w-0 flex-col gap-[clamp(1.75rem,3vw,2.5rem)] lg:col-span-8 xl:col-span-9">
            {hasFilters && (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13px] text-muted-foreground">
                  Showing{" "}
                  <strong className="font-semibold text-foreground tabular-nums">
                    {totalCount}
                  </strong>{" "}
                  {totalCount === 1 ? "article" : "articles"}
                  {activeCategory && (
                    <>
                      {" "}
                      in{" "}
                      <span className="font-medium text-foreground">
                        {activeCategory}
                      </span>
                    </>
                  )}
                  {activeTag && (
                    <>
                      {" "}
                      tagged{" "}
                      <span className="font-medium text-primary">
                        #{activeTag}
                      </span>
                    </>
                  )}
                  {activeQuery && (
                    <>
                      {" "}
                      matching{" "}
                      <span className="font-medium text-foreground">
                        &ldquo;{activeQuery}&rdquo;
                      </span>
                    </>
                  )}
                </p>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  icon={<X aria-hidden="true" />}
                  onClick={() => clear()}
                  className="text-[12px] font-semibold"
                >
                  Clear filters
                </Button>
              </div>
            )}

            {posts.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
                <p className="font-display text-xl font-semibold text-foreground">
                  No matching stories yet.
                </p>
                <p className="max-w-sm text-[13.5px] text-muted-foreground">
                  Try another search keyword or reset your active category and
                  tag filters.
                </p>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => clear()}
                  className="mt-1 h-9 px-5 text-[12.5px] font-semibold"
                >
                  Reset filters
                </Button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 gap-[clamp(1.1rem,2vw,1.5rem)] sm:grid-cols-2"
              >
                <AnimatePresence mode="popLayout">
                  {posts.map((post, idx) => (
                    <motion.div
                      layout
                      key={post.slug}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{
                        duration: 0.42,
                        delay: Math.min(idx * 0.05, 0.2),
                        ease: EASE,
                      }}
                    >
                      <Link
                        href={`/blog/${post.slug}` as Route}
                        aria-label={`Read article: ${post.title}`}
                        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card transition-[border-color,box-shadow] duration-300 hover:border-primary/45 hover:shadow-[0_16px_38px_-24px_color-mix(in_oklch,var(--foreground)_20%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                      >
                        <PixelReveal
                          cellSize={48}
                          corner={CORNERS[idx % CORNERS.length].corner}
                          waveOrigin={CORNERS[idx % CORNERS.length].waveOrigin}
                          maskClassName="bg-card"
                          duration={520}
                          stagger={420}
                          amount={0.25}
                          className="bg-secondary"
                        >
                          <div className="relative aspect-16/10 w-full overflow-hidden bg-secondary">
                            <Image
                              src={post.image}
                              alt={post.title}
                              fill
                              sizes="(min-width: 1024px) 34vw, (min-width: 640px) 48vw, 100vw"
                              className="object-cover object-center transition-[filter,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                            />
                            <div className="absolute top-3 left-3 flex flex-col items-center rounded-xl border border-border/70 bg-card/92 px-2.5 py-1.5 text-center leading-none backdrop-blur-sm">
                              <span className="font-display text-[15px] font-bold text-foreground tabular-nums">
                                {post.day}
                              </span>
                              <span className="mt-0.5 text-[9.5px] font-semibold tracking-[0.06em] text-muted-foreground uppercase">
                                {post.monthYear}
                              </span>
                            </div>
                            <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-border/60 bg-card/90 px-2.5 py-1 text-[10.5px] font-medium text-foreground backdrop-blur-sm">
                              <Clock
                                className="size-3 text-primary"
                                aria-hidden="true"
                              />
                              {post.readTime}
                            </span>
                          </div>
                        </PixelReveal>

                        <div className="flex flex-1 flex-col justify-between gap-5 p-[clamp(1.15rem,2vw,1.5rem)]">
                          <div className="flex flex-col gap-2.5">
                            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.16em] text-primary uppercase">
                              <FourPointStarIcon
                                className="size-2.5 shrink-0"
                                aria-hidden="true"
                              />
                              {post.category}
                            </span>

                            <h3 className="font-display text-[clamp(1.15rem,1.5vw,1.35rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-foreground transition-colors duration-300 group-hover:text-primary">
                              {post.title}
                              {post.titleAccent ? ` ${post.titleAccent}` : ""}
                            </h3>

                            <p className="line-clamp-2 text-[13.5px] leading-[1.6] text-muted-foreground">
                              {post.excerpt}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-3 border-t border-dashed border-border pt-4">
                            <AuthorRow author={post.author} />
                            <span
                              aria-hidden="true"
                              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                            >
                              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

            {pageCount > 1 && (
              <div className="border-t border-border/60 pt-6">
                <Pagination
                  page={page}
                  pageCount={pageCount}
                  hrefFor={hrefFor}
                  onPageChange={(nextPage) => {
                    set("page", nextPage === 1 ? null : nextPage, {
                      scroll: false,
                    });
                    scrollToListingTop();
                  }}
                />
              </div>
            )}
          </div>

          {/* Right sticky editorial sidebar (reads query params directly) */}
          <BlogSidebar interactive />
        </div>
      </div>
    </section>
  );
}
