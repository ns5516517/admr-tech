"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, ArrowUp, Globe, Mail, MapPin, Phone } from "lucide-react";
import { useLenis } from "lenis/react";
import { Button } from "@/components/button";
import { SiteLogo } from "@/components/site-logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsappIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/social-icons";
import { Tooltip } from "@/components/tooltip";
import { Separator } from "@/components/ui/separator";

const VERTICAL_LINKS: { slug: string; desktop: string; mobile: string }[] = [
  {
    slug: "digital-marketing",
    desktop: "Digital Marketing",
    mobile: "Digital Marketing",
  },
  {
    slug: "brand-strategy-creatives",
    desktop: "Brand & Creatives",
    mobile: "Brand & Creatives",
  },
  {
    slug: "media-planning-buying",
    desktop: "Media Planning & Buying",
    mobile: "Media Planning",
  },
  {
    slug: "public-relations",
    desktop: "Public Relations",
    mobile: "Public Relations",
  },
  {
    slug: "celebrity-influencer",
    desktop: "Celebrity & Influencer",
    mobile: "Influencer",
  },
  {
    slug: "event-management",
    desktop: "Event Management",
    mobile: "Events",
  },
];

const COMPANY_LINKS: { label: string; href: Route; sectionId?: string }[] = [
  { label: "About us", href: "/about" },
  { label: "Our work", href: "/#in-action", sectionId: "#in-action" },
  { label: "Clients", href: "/#clients", sectionId: "#clients" },
  { label: "Careers", href: "/#contact", sectionId: "#contact" },
  { label: "Blog", href: "/#in-action", sectionId: "#in-action" },
  { label: "Contact", href: "/contact" },
];

const SOCIALS = [
  { label: "Instagram", icon: InstagramIcon, href: "#contact" },
  { label: "Facebook", icon: FacebookIcon, href: "#contact" },
  { label: "LinkedIn", icon: LinkedinIcon, href: "#contact" },
  { label: "YouTube", icon: YoutubeIcon, href: "#contact" },
  { label: "X", icon: XIcon, href: "#contact" },
  { label: "WhatsApp", icon: WhatsappIcon, href: "#contact" },
];

export function SiteFooter() {
  const pathname = usePathname();
  const router = useRouter();
  const lenis = useLenis();

  const scrollToSection = (sectionId: string) => {
    if (pathname !== "/") {
      router.push(`/${sectionId}` as Route);
      return;
    }
    const target = document.querySelector(sectionId);
    if (target instanceof HTMLElement) {
      if (lenis) {
        lenis.scrollTo(target, { offset: -68, duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="dark border-t border-border/60 bg-background text-foreground">
      <div className="container mx-auto px-2.5 pt-12 pb-6 sm:pt-14 sm:pb-6 lg:pt-16 lg:pb-6">
        {/* Top brand + socials row */}
        <div className="flex flex-col gap-6 pb-8 sm:pb-9 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md space-y-2.5">
            <SiteLogo />
            <p className="font-display text-[15.5px] leading-[1.45] text-foreground/90 sm:text-[17px]">
              One company. Six verticals.{" "}
              <span className="font-serif text-[1.1em] italic text-primary">
                Complete marketing solutions.
              </span>
            </p>
            <p className="text-[11px] tracking-[0.06em] text-muted-foreground sm:text-[11.5px]">
              A unit of{" "}
              <strong className="font-semibold text-foreground">
                MONARCH INDIA
              </strong>
            </p>
          </div>

          <div className="space-y-2.5 md:text-right">
            <p className="hidden text-[10px] font-semibold tracking-[0.18em] text-primary uppercase md:block">
              Follow Us
            </p>
            <div className="flex flex-wrap gap-2 md:justify-end">
              {SOCIALS.map(({ label, icon: Icon, href }) => (
                <Tooltip key={label} content={label} side="top" delay={180}>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(href);
                    }}
                    aria-label={label}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-input bg-card/70 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                  >
                    <Icon className="size-3.5" />
                  </a>
                </Tooltip>
              ))}
            </div>
          </div>
        </div>

        <Separator className="bg-border/70" />

        {/* Links & offices grid — mobile PDF order and desktop 5-column grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-8 sm:gap-y-9 md:grid-cols-3 lg:grid-cols-5 lg:gap-8 lg:py-9">
          {/* Get in touch first on mobile */}
          <div className="order-1 col-span-2 space-y-3 md:order-5 md:col-span-3 lg:col-span-1">
            <h3 className="text-[10.5px] font-semibold tracking-[0.18em] text-primary uppercase">
              Get in Touch
            </h3>
            <div className="space-y-2 text-[13px] text-muted-foreground">
              <a
                href="tel:+919998277782"
                className="flex items-center gap-2 font-semibold text-foreground transition-colors hover:text-primary"
              >
                <Phone className="hidden size-3.5 shrink-0 text-primary md:block" />
                <span className="text-base md:text-[13px]">+91 99982 77782</span>
              </a>
              <a
                href="mailto:support@admrtechnologies.com"
                className="flex items-center gap-2 break-all transition-colors hover:text-foreground"
              >
                <Mail className="hidden size-3.5 shrink-0 text-primary md:block" />
                support@admrtechnologies.com
              </a>
              <Link
                href="/"
                onClick={(e) => {
                  if (pathname === "/") {
                    e.preventDefault();
                    scrollToTop();
                  }
                }}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Globe className="hidden size-3.5 shrink-0 text-primary md:block" />
                www.admrtechnologies.com
              </Link>
            </div>
            <div className="hidden pt-1.5 lg:block">
              <Button
                variant="primary"
                size="md"
                className="h-9 px-5 text-[12px] font-semibold"
                trailingIcon={<ArrowRight className="size-3.5" />}
                onClick={() => router.push("/contact")}
              >
                Start a project
              </Button>
            </div>
          </div>

          {/* Corporate office */}
          <div className="order-2 space-y-3 md:order-3">
            <h3 className="text-[10.5px] font-semibold tracking-[0.18em] text-primary uppercase">
              Corporate Office
            </h3>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 hidden size-3.5 shrink-0 text-primary md:block" />
              <address className="not-italic text-[12px] leading-relaxed text-muted-foreground sm:text-[13px]">
                Anthurium, Tower A, Floor 12A,
                <br />
                Unit No. 04, Sector 73,
                <br />
                Noida – 201307
                <br />
                Uttar Pradesh, India
              </address>
            </div>
          </div>

          {/* Registered office */}
          <div className="order-3 space-y-3 md:order-4">
            <h3 className="text-[10.5px] font-semibold tracking-[0.18em] text-primary uppercase">
              Registered Office
            </h3>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 hidden size-3.5 shrink-0 text-primary md:block" />
              <address className="not-italic text-[12px] leading-relaxed text-muted-foreground sm:text-[13px]">
                H-3171, 30th Floor,
                <br />
                Gaur Siddhartham, Siddharth Vihar,
                <br />
                Ghaziabad – 201009
                <br />
                Uttar Pradesh, India
              </address>
            </div>
          </div>

          {/* Verticals */}
          <div className="order-4 space-y-3 md:order-1">
            <h3 className="text-[10.5px] font-semibold tracking-[0.18em] text-primary uppercase">
              <Link
                href="/verticals"
                className="transition-opacity hover:opacity-80"
              >
                Verticals
              </Link>
            </h3>
            <ul className="space-y-1.5 text-[12px] text-muted-foreground sm:text-[13px]">
              {VERTICAL_LINKS.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/verticals/${item.slug}` as Route}
                    className="transition-colors hover:text-foreground"
                  >
                    <span className="md:hidden">{item.mobile}</span>
                    <span className="hidden md:inline">{item.desktop}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="order-5 space-y-3 md:order-2">
            <h3 className="text-[10.5px] font-semibold tracking-[0.18em] text-primary uppercase">
              Company
            </h3>
            <ul className="space-y-1.5 text-[12px] text-muted-foreground sm:text-[13px]">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(e) => {
                      if (item.sectionId && pathname === "/") {
                        e.preventDefault();
                        scrollToSection(item.sectionId);
                      }
                    }}
                    className="transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full-width mobile/tablet CTA button */}
        <div className="pb-7 lg:hidden">
          <Button
            variant="primary"
            size="lg"
            className="h-12 w-full text-sm font-semibold"
            trailingIcon={<ArrowRight className="size-4" />}
            onClick={() => router.push("/contact")}
          >
            Start a project
          </Button>
        </div>

        <Separator className="bg-border/70" />

        {/* Bottom bar — tight bottom spacing, zero dead space */}
        <div className="flex flex-col gap-2.5 pt-5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="leading-relaxed">
            © 2026 ADMR Technologies Pvt. Ltd. · All rights reserved
            <span className="hidden sm:inline"> · </span>
            <br className="sm:hidden" />
            CIN U63111UW2026PTC259604
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-use"
              className="transition-colors hover:text-foreground"
            >
              Terms of Use
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex cursor-pointer items-center gap-1 font-medium text-foreground transition-colors hover:text-primary"
            >
              Back to top
              <ArrowUp className="size-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
