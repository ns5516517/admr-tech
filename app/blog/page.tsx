import type { Metadata } from "next";
import { BlogBanner } from "@/components/blog/blog-banner";
import { BlogFeed } from "@/components/blog/blog-feed";

export const metadata: Metadata = {
  title: "Blog — ADMR Technologies",
  description:
    "Insights, strategy notes, and campaign stories from ADMR Technologies across digital marketing, branding, media, PR, creators, and events.",
};

export default function BlogPage() {
  return (
    <>
      <BlogBanner />
      <BlogFeed />
    </>
  );
}
