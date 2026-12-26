"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsappIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/social-icons";
import { Tooltip } from "@/components/tooltip";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const SOCIALS = [
  { label: "Instagram", icon: InstagramIcon, href: "https://instagram.com" },
  { label: "Facebook", icon: FacebookIcon, href: "https://facebook.com" },
  { label: "LinkedIn", icon: LinkedinIcon, href: "https://linkedin.com" },
  { label: "YouTube", icon: YoutubeIcon, href: "https://youtube.com" },
  { label: "X", icon: XIcon, href: "https://x.com" },
  { label: "WhatsApp", icon: WhatsappIcon, href: "https://wa.me/919998277782" },
];

export function ContactInfoStrip() {
  return (
    <section
      aria-label="Contact information"
      className="bg-background pt-0 pb-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="rounded-3xl border border-border/50 bg-card text-card-foreground"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {/* Corporate Office */}
            <div className="space-y-3 p-[clamp(1.35rem,2.5vw,2.25rem)]">
              <h3 className="flex items-center gap-2 font-display text-[clamp(0.95rem,1.15vw,1.075rem)] font-semibold tracking-[-0.015em] text-foreground">
                <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                Corporate Office
              </h3>
              <address className="not-italic text-[clamp(0.8125rem,0.95vw,0.875rem)] leading-relaxed text-muted-foreground">
                Anthurium, Tower A, Floor 12A,
                <br />
                Unit No. 04, Sector 73,
                <br />
                Noida – 201307, UP, India
              </address>
            </div>

            {/* Registered Office */}
            <div
              className={cn(
                "space-y-3 border-t border-dashed border-border/70 p-[clamp(1.35rem,2.5vw,2.25rem)]",
                "sm:border-t-0 sm:border-l lg:border-t-0 lg:border-l"
              )}
            >
              <h3 className="flex items-center gap-2 font-display text-[clamp(0.95rem,1.15vw,1.075rem)] font-semibold tracking-[-0.015em] text-foreground">
                <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                Registered Office
              </h3>
              <address className="not-italic text-[clamp(0.8125rem,0.95vw,0.875rem)] leading-relaxed text-muted-foreground">
                H-3171, 30th Floor,
                <br />
                Gaur Siddhartham, Siddharth Vihar,
                <br />
                Ghaziabad – 201009, UP, India
              </address>
            </div>

            {/* Phone / Email */}
            <div
              className={cn(
                "space-y-3 border-t border-dashed border-border/70 p-[clamp(1.35rem,2.5vw,2.25rem)]",
                "lg:border-t-0 lg:border-l"
              )}
            >
              <h3 className="flex items-center gap-2 font-display text-[clamp(0.95rem,1.15vw,1.075rem)] font-semibold tracking-[-0.015em] text-foreground">
                <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                Phone / Email
              </h3>
              <div className="space-y-1.5 text-[clamp(0.8125rem,0.95vw,0.875rem)] leading-relaxed text-muted-foreground">
                <a
                  href="tel:+919998277782"
                  className="block font-medium text-foreground transition-colors hover:text-primary"
                >
                  +91 99982 77782
                </a>
                <a
                  href="mailto:support@admrtechnologies.com"
                  className="inline-flex items-center gap-1.5 break-all transition-colors hover:text-foreground"
                >
                  <Mail className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                  support@admrtechnologies.com
                </a>
              </div>
            </div>

            {/* Follow Us */}
            <div
              className={cn(
                "space-y-3 border-t border-dashed border-border/70 p-[clamp(1.35rem,2.5vw,2.25rem)]",
                "sm:border-l lg:border-t-0 lg:border-l"
              )}
            >
              <h3 className="font-display text-[clamp(0.95rem,1.15vw,1.075rem)] font-semibold tracking-[-0.015em] text-foreground">
                Follow Us
              </h3>
              <div className="flex flex-wrap gap-2 pt-0.5">
                {SOCIALS.map(({ label, icon: Icon, href }) => (
                  <Tooltip key={label} content={label} side="top" delay={180}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex size-9 items-center justify-center rounded-full border border-border/60 bg-background text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <Icon className="size-3.5" />
                    </a>
                  </Tooltip>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
