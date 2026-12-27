import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogBanner } from "@/components/blog/blog-banner";
import { BlogFeed } from "@/components/blog/blog-feed";
import { Skeleton } from "@/components/skeleton";
import { BLOG_POSTS } from "@/lib/blog";

const PAGE_SIZE = 6;

export const metadata: Metadata = {
  title: "Blog — ADMR Technologies",
  description:
    "Insights, strategy notes, and campaign stories from ADMR Technologies across digital marketing, branding, media, PR, creators, and events.",
};

type BlogSearchParams = Promise<{
  category?: string | string[];
  tag?: string | string[];
  q?: string | string[];
  page?: string | string[];
}>;

const first = (value?: string | string[]) =>
  Array.isArray(value) ? value[0] : value;

function BlogFeedFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading blog articles"
      className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)]"
    >
      <div className="container mx-auto flex flex-col gap-[clamp(1.75rem,3.5vw,2.75rem)] px-[clamp(0.75rem,2vw,1.5rem)]">
        <Skeleton
          shape="block"
          width="100%"
          height="clamp(16rem, 30vw, 24rem)"
          className="rounded-3xl"
        />
        <div className="grid grid-cols-1 gap-[clamp(1.75rem,3vw,2.75rem)] lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-[clamp(1.1rem,2vw,1.5rem)] sm:grid-cols-2 lg:col-span-8 xl:col-span-9">
            {Array.from({ length: 4 }, (_, i) => (
              <div
                key={i}
                className="flex flex-col gap-3 rounded-3xl border border-border/60 bg-card p-4"
              >
                <Skeleton
                  shape="block"
                  width="100%"
                  height="11rem"
                  className="rounded-2xl"
                />
                <Skeleton shape="line" width="38%" height={12} />
                <Skeleton shape="line" width="88%" height={18} />
                <Skeleton shape="line" width="72%" height={12} />
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-5 lg:col-span-4 xl:col-span-3">
            <Skeleton
              shape="block"
              width="100%"
              height="18rem"
              className="rounded-3xl"
            />
            <Skeleton
              shape="block"
              width="100%"
              height="16rem"
              className="rounded-3xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

async function BlogListSection({
  searchParams,
}: {
  searchParams: BlogSearchParams;
}) {
  const sp = await searchParams;
  const category = first(sp.category)?.trim() || "";
  const tag = first(sp.tag)?.trim() || "";
  const q = first(sp.q)?.trim().toLowerCase() || "";
  const rawPage = Number.parseInt(first(sp.page) ?? "1", 10);

  const filtered = BLOG_POSTS.filter((post) => {
    if (category && category !== "All" && post.category !== category) {
      return false;
    }
    if (tag && !post.tags.includes(tag)) {
      return false;
    }
    if (!q) return true;
    return (
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.tags.some((item) => item.toLowerCase().includes(q)) ||
      post.author.name.toLowerCase().includes(q)
    );
  });

  const hasFilters = Boolean((category && category !== "All") || tag || q);
  const featuredCandidate = !hasFilters
    ? filtered.find((post) => post.featured) ?? null
    : null;
  const regularPosts = featuredCandidate
    ? filtered.filter((post) => post.slug !== featuredCandidate.slug)
    : filtered;

  const totalCount = hasFilters ? filtered.length : regularPosts.length;
  const pageCount = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const page = Number.isFinite(rawPage)
    ? Math.min(Math.max(1, rawPage), pageCount)
    : 1;

  const start = (page - 1) * PAGE_SIZE;
  const posts = regularPosts.slice(start, start + PAGE_SIZE);
  const featuredPost = page === 1 ? featuredCandidate : null;

  return (
    <BlogFeed
      featuredPost={featuredPost}
      posts={posts}
      totalCount={totalCount}
      page={page}
      pageCount={pageCount}
    />
  );
}

export default function BlogPage({
  searchParams,
}: {
  searchParams: BlogSearchParams;
}) {
  return (
    <>
      <BlogBanner />
      <Suspense fallback={<BlogFeedFallback />}>
        <BlogListSection searchParams={searchParams} />
      </Suspense>
    </>
  );
}
