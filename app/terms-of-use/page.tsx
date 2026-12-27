import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal/legal-page-view";
import { TERMS_OF_USE } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms of Use — ADMR Technologies",
  description:
    "Terms and conditions governing your access to and use of the ADMR Technologies Pvt. Ltd. website and content.",
};

export default function TermsOfUsePage() {
  return (
    <LegalPageView
      doc={TERMS_OF_USE}
      sibling={{ label: "Privacy Policy", href: "/privacy-policy" }}
    />
  );
}
