"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { Button } from "@/components/button";
import GlassSurface from "@/components/glass-surface";
import { Sheet } from "@/components/sheet";
import { SiteLogo } from "@/components/site-logo";

const NAV_LINKS = [
  { num: "01", label: "About", href: "#who-we-are" },
  { num: "02", label: "Verticals", href: "#ecosystem" },
  { num: "03", label: "Our Work", href: "#in-action" },
  { num: "04", label: "Clients", href: "#clients" },
  { num: "05", label: "Contact", href: "#contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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

  const handleScrollTo = (href: string) => {
    setMobileOpen(false);
    requestAnimationFrame(() => {
      const target = document.querySelector(href);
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

  const navInner = (adaptive: boolean) => (
    <div className="flex w-full items-center justify-between">
      <a
        href="#hero"
        onClick={(e) => {
          e.preventDefault();
          handleScrollTo("#hero");
        }}
        className="inline-flex items-center focus-visible:outline-none"
        aria-label="ADMR Technologies Home"
      >
        <SiteLogo />
      </a>

      <nav
        className="hidden items-center gap-7 md:flex lg:gap-9"
        aria-label="Primary navigation"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              handleScrollTo(link.href);
            }}
            className={`text-[13px] font-medium transition-opacity hover:opacity-100 ${
              adaptive ? "text-current opacity-85" : "text-foreground/85 hover:text-foreground"
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="hidden md:flex">
        <Button
          variant="primary"
          size="md"
          className="h-9 px-5 text-[12.5px] font-semibold"
          trailingIcon={<ArrowRight className="size-3.5" />}
          onClick={() => handleScrollTo("#contact")}
        >
          Let&apos;s Talk
        </Button>
      </div>

      {/* Single morphing open/close button sitting at header z-50, strictly above the z-40 left Sheet */}
      <button
        type="button"
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-expanded={mobileOpen}
        aria-haspopup="dialog"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        className={`relative z-50 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border transition-colors md:hidden ${
          adaptive
            ? "border-current/25 text-current hover:border-primary"
            : "border-input bg-background/50 text-foreground backdrop-blur-sm hover:border-primary hover:bg-foreground/10"
        }`}
      >
        <span className="relative block h-3.5 w-4" aria-hidden="true">
          <motion.span
            initial={false}
            animate={mobileOpen ? { y: 0, rotate: 45 } : { y: -3.5, rotate: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="absolute top-1/2 left-0 block h-[1.7px] w-4 -translate-y-1/2 rounded-full bg-current"
          />
          <motion.span
            initial={false}
            animate={mobileOpen ? { y: 0, rotate: -45 } : { y: 3.5, rotate: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="absolute top-1/2 left-0 block h-[1.7px] w-4 -translate-y-1/2 rounded-full bg-current"
          />
        </span>
      </button>
    </div>
  );

  return (
    <>
      <header
        className={`pointer-events-none fixed top-0 right-0 left-0 z-50 w-full transition-[padding] duration-300 ease-out ${
          scrolled ? "px-2.5 pt-3 sm:pt-3.5" : "px-0 pt-0"
        }`}
      >
        {scrolled ? (
          <div className="pointer-events-auto mx-auto w-full max-w-4xl">
            <GlassSurface
              width="100%"
              height={56}
              borderRadius={28}
              tint="auto"
              tintOpacity={0.08}
              frost={2}
              refraction={1}
              depth={16}
              zoom={1}
              dispersion={0.22}
              shine={1.2}
              lightAngle={315}
              shadow={0.35}
              saturation={1.15}
              brightness={1.02}
              elasticity={0.3}
              interactive={false}
              followPointer
              adaptive
              intro={false}
              className="px-4 sm:px-5"
            >
              {navInner(true)}
            </GlassSurface>
          </div>
        ) : (
          <div className="dark pointer-events-auto container mx-auto flex h-16 items-center px-2.5 text-foreground sm:h-18">
            {navInner(false)}
          </div>
        )}
      </header>

      {/* Hairline UI Left Sheet rendered at z-40 (below header z-50) with no extra close button inside */}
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
                  handleScrollTo("#contact");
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
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(link.href);
                }}
                className="group flex items-center justify-between py-4 text-foreground transition-colors hover:text-primary"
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
              </a>
            ))}
          </nav>
        </Sheet>
      </div>
    </>
  );
}
