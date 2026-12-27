"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Input } from "@/components/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { useQueryParams } from "@/hooks/use-query-params";
import { BLOG_CATEGORIES, BLOG_POSTS, BLOG_TAGS } from "@/lib/blog";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export interface BlogSidebarProps {
  /** Read & write category/tag/search directly via useQueryParams (used on /blog). */
  interactive?: boolean;
  /** Highlighted category row when read-only (e.g. current article's category). */
  highlightCategory?: string;
  /** Optional explicit category subset (e.g. only the current post's categories). */
  categories?: string[];
}

function InteractiveSidebarContent() {
  const { get, set } = useQueryParams();
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeCategory = get("category") ?? "All";
  const activeTag = get("tag");
  const urlQuery = get("q") ?? "";
  const [draftQuery, setDraftQuery] = useState(urlQuery);

  // Keep draft synchronized when URL query is cleared externally (e.g. Clear filters button)
  const [lastUrlQuery, setLastUrlQuery] = useState(urlQuery);
  if (urlQuery !== lastUrlQuery) {
    setLastUrlQuery(urlQuery);
    setDraftQuery(urlQuery);
  }

  const isSearchExpanded = searchOpen || draftQuery.trim().length > 0;

  useEffect(() => {
    if (!searchOpen) return;
    const id = requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
    return () => cancelAnimationFrame(id);
  }, [searchOpen]);

  // Debounce URL updates while typing so history stays crisp
  useEffect(() => {
    if (draftQuery === urlQuery) return;
    const id = window.setTimeout(() => {
      set("q", draftQuery.trim() || null, {
        replace: true,
        reset: ["page"],
      });
    }, 220);
    return () => window.clearTimeout(id);
  }, [draftQuery, set, urlQuery]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: BLOG_POSTS.length };
    for (const post of BLOG_POSTS) {
      map[post.category] = (map[post.category] ?? 0) + 1;
    }
    return map;
  }, []);

  return (
    <aside className="flex flex-col gap-5 lg:col-span-4 lg:sticky lg:top-24 lg:self-start xl:col-span-3">
      {/* Categories + morphing search */}
      <div className="rounded-3xl border border-border/60 bg-card p-5">
        <div className="relative mb-3 flex h-9 items-center justify-between gap-2 border-b border-border/60 pb-2">
          <h2
            className={cn(
              "shrink-0 font-display text-[15px] font-semibold whitespace-nowrap tracking-[-0.015em] text-foreground transition-opacity duration-200",
              isSearchExpanded && "pointer-events-none opacity-0"
            )}
          >
            Categories
          </h2>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search articles"
            aria-expanded={isSearchExpanded}
            className={cn(
              "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-background text-muted-foreground transition-[opacity,color,border-color] duration-200 hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
              isSearchExpanded && "pointer-events-none opacity-0"
            )}
          >
            <Search className="size-3.5" aria-hidden="true" />
          </button>

          <AnimatePresence initial={false}>
            {isSearchExpanded && (
              <motion.div
                key="categories-search"
                initial={{
                  opacity: 0,
                  clipPath: "inset(0 0 0 calc(100% - 2rem) round 9999px)",
                }}
                animate={{
                  opacity: 1,
                  clipPath: "inset(0 0 0 0% round 9999px)",
                }}
                exit={{
                  opacity: 0,
                  clipPath: "inset(0 0 0 calc(100% - 2rem) round 9999px)",
                }}
                transition={{ duration: 0.34, ease: EASE }}
                onBlur={(e) => {
                  if (e.currentTarget.contains(e.relatedTarget)) return;
                  if (draftQuery.trim() === "") {
                    setSearchOpen(false);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape" && draftQuery.trim() === "") {
                    setSearchOpen(false);
                  }
                }}
                className="absolute inset-x-0 -top-1 z-10"
              >
                <Field className="w-full">
                  <FieldLabel htmlFor="blog-search" className="sr-only">
                    Search blog articles
                  </FieldLabel>
                  <Input
                    ref={searchInputRef}
                    id="blog-search"
                    type="text"
                    inputMode="search"
                    value={draftQuery}
                    onValueChange={setDraftQuery}
                    clearable
                    leading={<Search aria-hidden="true" />}
                    placeholder="Search articles..."
                  />
                </Field>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <ul className="divide-y divide-border/50">
          {BLOG_CATEGORIES.map((category) => {
            const isHighlighted = activeCategory === category;
            return (
              <li key={category}>
                <button
                  type="button"
                  onClick={() =>
                    set("category", category === "All" ? null : category, {
                      reset: ["page"],
                    })
                  }
                  className={cn(
                    "group flex w-full cursor-pointer items-center justify-between py-2.5 text-left text-[13px] transition-colors",
                    isHighlighted
                      ? "font-semibold text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-1.5 rounded-full transition-colors",
                        isHighlighted
                          ? "bg-primary"
                          : "bg-border group-hover:bg-primary/60"
                      )}
                    />
                    {category}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10.5px] font-semibold tabular-nums transition-colors",
                      isHighlighted
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    )}
                  >
                    {String(categoryCounts[category] ?? 0).padStart(2, "0")}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <RecentPostsCard />

      {/* Interactive Popular Tags */}
      <div className="rounded-3xl border border-border/60 bg-card p-5">
        <div className="mb-3.5 flex items-center justify-between border-b border-border/60 pb-2.5">
          <h2 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-foreground">
            Popular Tags
          </h2>
          <span className="h-0.5 w-6 rounded-full bg-primary" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {BLOG_TAGS.map((tag) => {
            const isActive = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() =>
                  set("tag", isActive ? null : tag, { reset: ["page"] })
                }
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-colors",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/70 bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

function RecentPostsCard() {
  return (
    <div className="rounded-3xl border border-border/60 bg-card p-5">
      <div className="mb-3.5 flex items-center justify-between border-b border-border/60 pb-2.5">
        <h2 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-foreground">
          Recent Posts
        </h2>
        <span className="h-0.5 w-6 rounded-full bg-primary" />
      </div>
      <ul className="flex flex-col gap-3.5">
        {BLOG_POSTS.slice(0, 4).map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}` as Route}
              className="group flex w-full items-start gap-3 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <div className="relative size-15 shrink-0 overflow-hidden rounded-xl bg-secondary">
                <Image
                  src={post.image}
                  alt=""
                  fill
                  sizes="60px"
                  className="object-cover object-center transition-[filter,scale] duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-primary">
                  <Calendar className="size-3 shrink-0" aria-hidden="true" />
                  {post.dateLabel}
                </span>
                <span className="line-clamp-2 text-[12.5px] leading-snug font-semibold text-foreground transition-colors group-hover:text-primary">
                  {post.title}
                  {post.titleAccent ? ` ${post.titleAccent}` : ""}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BlogSidebar({
  interactive = false,
  highlightCategory,
  categories,
}: BlogSidebarProps) {
  if (interactive) {
    return <InteractiveSidebarContent />;
  }

  const visibleCategories =
    categories ?? BLOG_CATEGORIES.filter((category) => category !== "All");

  return (
    <aside className="flex flex-col gap-5 lg:col-span-4 lg:sticky lg:top-24 lg:self-start xl:col-span-3">
      {/* Read-only Categories */}
      <div className="rounded-3xl border border-border/60 bg-card p-5">
        <div className="mb-3 flex h-9 items-center justify-between gap-2 border-b border-border/60 pb-2">
          <h2 className="shrink-0 font-display text-[15px] font-semibold whitespace-nowrap tracking-[-0.015em] text-foreground">
            Categories
          </h2>
          <span className="h-0.5 w-6 rounded-full bg-primary" />
        </div>

        <ul className="divide-y divide-border/50">
          {visibleCategories.map((category) => {
            const isHighlighted = highlightCategory === category;
            return (
              <li key={category}>
                <div
                  className={cn(
                    "flex w-full items-center justify-between py-2.5 text-left text-[13px]",
                    isHighlighted
                      ? "font-semibold text-primary"
                      : "text-muted-foreground"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-1.5 rounded-full",
                        isHighlighted ? "bg-primary" : "bg-border"
                      )}
                    />
                    {category}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <RecentPostsCard />

      {/* Read-only Popular Tags */}
      <div className="rounded-3xl border border-border/60 bg-card p-5">
        <div className="mb-3.5 flex items-center justify-between border-b border-border/60 pb-2.5">
          <h2 className="font-display text-[15px] font-semibold tracking-[-0.015em] text-foreground">
            Popular Tags
          </h2>
          <span className="h-0.5 w-6 rounded-full bg-primary" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {BLOG_TAGS.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full border border-border/70 bg-background px-3 py-1.5 text-[11.5px] font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
