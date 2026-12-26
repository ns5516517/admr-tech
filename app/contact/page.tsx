import type { Metadata } from "next";
import { ContactBanner } from "@/components/contact/contact-banner";
import { ContactFormSection } from "@/components/contact/contact-form-section";
import { ContactInfoStrip } from "@/components/contact/contact-info-strip";
import { ContactOfficesSection } from "@/components/contact/contact-offices-section";
import { ContactParallaxWindow } from "@/components/contact/contact-parallax-window";

export const metadata: Metadata = {
  title: "Contact Us — ADMR Technologies",
  description:
    "Connect with ADMR Technologies across Digital Marketing, Brand Strategy & Creatives, Media Planning & Buying, PR, Influencer, and Event Management.",
};

export default function ContactPage() {
  return (
    <>
      <ContactBanner />
      <ContactFormSection />
      <ContactInfoStrip />
      <ContactParallaxWindow />
      <ContactOfficesSection />
    </>
  );
}
