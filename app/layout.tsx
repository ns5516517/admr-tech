import type { Metadata } from "next";
import { Instrument_Serif, Manrope, Outfit } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { SitePreloader } from "@/components/preloader/site-preloader";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const outfit = Outfit({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-outfit",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: "ADMR Technologies — Integrated Marketing & Communications Agency",
  description:
    "Six verticals. One team. Complete marketing solutions — Digital Marketing, Brand Strategy & Creatives, Media Planning & Buying, Public Relations, Celebrity & Influencer, and Event Management.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "antialiased",
        outfit.variable,
        manrope.variable,
        instrumentSerif.variable
      )}
    >
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground overflow-x-clip">
        <SmoothScrollProvider>
          <SitePreloader variant="none" showOnEveryLoad />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
