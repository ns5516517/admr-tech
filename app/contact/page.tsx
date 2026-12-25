import type { Metadata } from "next";
import { ContactBanner } from "@/components/contact/contact-banner";

export const metadata: Metadata = {
  title: "Contact Us — ADMR Technologies",
  description:
    "Connect with ADMR Technologies across Digital Marketing, Brand Strategy & Creatives, Media Planning & Buying, PR, Influencer, and Event Management.",
};

export default function ContactPage() {
  return <ContactBanner />;
}
