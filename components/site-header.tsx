"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Route } from "next";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { Button } from "@/components/button";
import GlassSurface from "@/components/glass-surface";
import { Sheet } from "@/components/sheet";
import { SiteLogo } from "@/components/site-logo";
import { VERTICALS } from "@/lib/verticals";
import { cn } from "@/lib/utils";

const NAV_LINKS: { num: string; label: string; href: Route; sectionId?: string }[] = [
  { num: "01", label: "About", href: "/about" },
  { num: "02", label: "Verticals", href: "/verticals" },
  { num: "03", label: "Our Work", href: "/#in-action", sectionId: "#in-action" },
  { num: "04", label: "Clients", href: "/#clients", sectionId: "#clients" },
  { num: "05", label: "Blog", href: "/blog" },
  { num: "06", label: "Contact", href: "/contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const MOBILE_GLASS_QUERY = "(pointer: coarse), (max-width: 767px)";
const subscribeMobileGlass = (onChange: () => void) => {
  const media = window.matchMedia(MOBILE_GLASS_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const useIsMobileGlass = () =>
  useSyncExternalStore(
    subscribeMobileGlass,
    () => window.matchMedia(MOBILE_GLASS_QUERY).matches,
    () => false
  );

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isMobileGlass = useIsMobileGlass();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [glassInk, setGlassInk] = useState<"light" | "dark">("light");
  const glassRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis(({ scroll }) => {
    setScrolled(scroll > 40);
  });

  // Sync initial scroll state on mount (e.g. page reloaded mid-scroll)
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      setScrolled(window.scrollY > 40);
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Keep the detached mobile trigger button synced with GlassSurface's adaptive data-ink attribute
  useEffect(() => {
    const el = glassRef.current;
    if (!el) return;
    const syncInk = () => {
      const next = el.getAttribute("data-ink");
      if (next === "dark" || next === "light") {
        setGlassInk(next);
      }
    };
    syncInk();
    const observer = new MutationObserver(syncInk);
    observer.observe(el, { attributes: true, attributeFilter: ["data-ink"] });
    return () => observer.disconnect();
  }, []);

  // Pause Lenis smooth scrolling while the mobile sheet is open
  useEffect(() => {
    if (!lenis) return;
    if (mobileOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      lenis.start();
    };
  }, [lenis, mobileOpen]);

  const handleScrollTo = (sectionId: string) => {
    setMobileOpen(false);
    if (pathname !== "/") {
      router.push(sectionId === "#hero" ? "/" : (`/${sectionId}` as Route));
      return;
    }
    requestAnimationFrame(() => {
      const target = document.querySelector(sectionId);
      if (target instanceof HTMLElement) {
        if (lenis) {
          lenis.start();
          lenis.scrollTo(target, { offset: 0, duration: 1.1 });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  };

  const navInner = (
    <div className="flex w-full items-center justify-between gap-4">
      <Link
        href="/"
        onClick={(e) => {
          if (pathname === "/") {
            e.preventDefault();
            handleScrollTo("#hero");
          } else {
            setMobileOpen(false);
          }
        }}
        className="inline-flex shrink-0 items-center text-current focus-visible:outline-none"
        aria-label="ADMR Technologies Home"
      >
        <SiteLogo />
      </Link>

      <nav
        className="hidden items-center gap-7 md:flex lg:gap-9"
        aria-label="Primary navigation"
      >
        {NAV_LINKS.map((link) => {
          const isExact = !link.sectionId && pathname === link.href;
          const isActive =
            isExact ||
            (!link.sectionId &&
              link.href !== "/" &&
              pathname.startsWith(`${link.href}/`));
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isExact ? "page" : undefined}
              onClick={(e) => {
                if (link.sectionId && pathname === "/") {
                  e.preventDefault();
                  handleScrollTo(link.sectionId);
                } else {
                  setMobileOpen(false);
                }
              }}
              className={cn(
                "text-[13px] font-medium whitespace-nowrap text-current transition-opacity duration-200 hover:opacity-100",
                isActive ? "opacity-100" : "opacity-85"
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="hidden shrink-0 md:flex">
        <Button
          variant="primary"
          size="md"
          className="h-9 px-5 text-[12.5px] font-semibold"
          trailingIcon={<ArrowRight className="size-3.5" />}
          onClick={() => {
            setMobileOpen(false);
            router.push("/contact");
          }}
        >
          Let&apos;s Talk
        </Button>
      </div>

      {/* Invisible spacer matching the detached z-50 mobile open/close button */}
      <span className="size-10 shrink-0 md:hidden" aria-hidden="true" />
    </div>
  );

  const buttonTone =
    !mobileOpen && scrolled && glassInk === "dark"
      ? "border-[#14232A]/25 text-[#14232A]"
      : mobileOpen
        ? "border-white/25 bg-[#0E1A1F]/40 text-white backdrop-blur-sm"
        : "border-white/25 text-white";

  return (
    <>
      <header
        className={cn(
          "pointer-events-none fixed top-0 right-0 left-0 z-30 w-full transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          scrolled ? "px-2.5 pt-3 sm:pt-3.5" : "px-0 pt-0"
        )}
      >
        {/* Outer wrapper keeps text-white so GlassSurface's isDarkSite() uses optimal dark/light threshold (0.41) and never flashes dark ink on the hero */}
        <div
          className={cn(
            "pointer-events-auto mx-auto w-full text-white transition-[max-width,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled ? "max-w-5xl px-0" : "container px-0"
          )}
        >
          <GlassSurface
            ref={glassRef}
            width="100%"
            height={scrolled ? 56 : 72}
            borderRadius={28}
            tint="auto"
            tintOpacity={scrolled ? 0.24 : 0}
            frost={2}
            refraction={1}
            depth={16}
            zoom={isMobileGlass ? 1 : 1.03}
            dispersion={isMobileGlass ? 0 : 0.22}
            shine={scrolled ? 1.2 : 0}
            lightAngle={315}
            shadow={scrolled ? 0.35 : 0}
            saturation={1.3}
            brightness={1.02}
            elasticity={0.25}
            interactive={false}
            followPointer={!isMobileGlass}
            adaptive
            intro={false}
            className={cn(
              "transition-[height,padding,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] *:data-glass-stage:transition-opacity *:data-glass-stage:duration-500 *:data-glass-stage:ease-[cubic-bezier(0.22,1,0.36,1)]",
              scrolled
                ? "px-4 sm:px-5 data-[ink=dark]:text-[#14232A] data-[ink=light]:text-white *:data-glass-stage:opacity-100"
                : "px-2.5 min-[426px]:max-[1536px]:px-0 text-white! *:data-glass-stage:opacity-0"
            )}
          >
            {navInner}
          </GlassSurface>
        </div>
      </header>

      {/* Detached mobile open/close button at z-50 so ONLY this button sits above the z-40 Sheet */}
      <div
        className={cn(
          "pointer-events-none fixed top-0 right-0 left-0 z-50 w-full transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden",
          scrolled ? "px-2.5 pt-3 sm:pt-3.5" : "px-0 pt-0"
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full items-center justify-end transition-[max-width,height,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            scrolled ? "h-14 max-w-4xl px-4 sm:px-5" : "container h-18 px-2.5"
          )}
        >
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-haspopup="dialog"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className={cn(
              "pointer-events-auto inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-primary",
              buttonTone
            )}
          >
            <span className="relative block h-3.5 w-4" aria-hidden="true">
              <motion.span
                initial={false}
                animate={
                  mobileOpen ? { y: 0, rotate: 45 } : { y: -3.5, rotate: 0 }
                }
                transition={{ duration: 0.28, ease: EASE }}
                className="absolute top-1/2 left-0 block h-[1.7px] w-4 -translate-y-1/2 rounded-full bg-current"
              />
              <motion.span
                initial={false}
                animate={
                  mobileOpen ? { y: 0, rotate: -45 } : { y: 3.5, rotate: 0 }
                }
                transition={{ duration: 0.28, ease: EASE }}
                className="absolute top-1/2 left-0 block h-[1.7px] w-4 -translate-y-1/2 rounded-full bg-current"
              />
            </span>
          </button>
        </div>
      </div>

      {/* Hairline UI Left Sheet rendered at z-40 (above z-30 header, below z-50 close button) */}
      <div className="md:hidden">
        <Sheet
          open={mobileOpen}
          onOpenChange={setMobileOpen}
          side="left"
          width={320}
          dialogClassName="dark"
          hideCloseButton
          useTopLayer={false}
          className="border border-border/70 bg-background text-foreground"
          title={
            <span className="text-[10.5px] font-semibold tracking-[0.2em] text-primary uppercase">
              Navigation
            </span>
          }
          footer={({ close }) => (
            <div className="w-full space-y-4">
              <div className="space-y-2 text-[12.5px] text-muted-foreground">
                <a
                  href="tel:+919998277782"
                  className="flex items-center gap-2 font-medium text-foreground transition-colors hover:text-primary"
                >
                  <Phone className="size-3.5 text-primary" />
                  +91 99982 77782
                </a>
                <a
                  href="mailto:support@admrtechnologies.com"
                  className="flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <Mail className="size-3.5 text-primary" />
                  support@admrtechnologies.com
                </a>
              </div>
              <Button
                variant="primary"
                size="lg"
                className="h-12 w-full text-[13.5px] font-semibold"
                trailingIcon={<ArrowRight className="size-4" />}
                onClick={() => {
                  close();
                  router.push("/contact");
                }}
              >
                Let&apos;s Talk
              </Button>
            </div>
          )}
        >
          <nav
            className="flex flex-col divide-y divide-border/50 pt-2"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => {
              const isExact = !link.sectionId && pathname === link.href;
              const isActive =
                isExact ||
                (!link.sectionId &&
                  link.href !== "/" &&
                  pathname.startsWith(`${link.href}/`));
              return (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isExact ? "page" : undefined}
                    onClick={(e) => {
                      if (link.sectionId && pathname === "/") {
                        e.preventDefault();
                        handleScrollTo(link.sectionId);
                      } else {
                        setMobileOpen(false);
                      }
                    }}
                    className={cn(
                      "group flex items-center justify-between py-4 transition-colors hover:text-primary",
                      isActive ? "text-primary" : "text-foreground"
                    )}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="text-[11px] font-semibold tracking-wider text-primary">
                        {link.num}
                      </span>
                      <span className="font-display text-2xl font-semibold tracking-tight">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                  </Link>

                  {link.href === "/verticals" && (
                    <ul
                      className="flex flex-col gap-0.5 pb-3 pl-7"
                      aria-label="Verticals"
                    >
                      {VERTICALS.map((vertical) => {
                        const verticalHref =
                          `/verticals/${vertical.slug}` as Route;
                        const isVerticalActive = pathname === verticalHref;
                        return (
                          <li key={vertical.slug}>
                            <Link
                              href={verticalHref}
                              aria-current={
                                isVerticalActive ? "page" : undefined
                              }
                              onClick={() => setMobileOpen(false)}
                              className={cn(
                                "flex items-center justify-between py-1.5 text-[13.5px] transition-colors hover:text-primary",
                                isVerticalActive
                                  ? "font-medium text-primary"
                                  : "text-muted-foreground"
                              )}
                            >
                              <span>{vertical.title}</span>
                              <ArrowUpRight className="size-3.5 shrink-0 opacity-60" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </Sheet>
      </div>
    </>
  );
}
