import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal/legal-page-view";
import { PRIVACY_POLICY } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy — ADMR Technologies",
  description:
    "How ADMR Technologies Pvt. Ltd. collects, uses, safeguards, and retains personal information across our website and six marketing verticals.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageView
      doc={PRIVACY_POLICY}
      sibling={{ label: "Terms of Use", href: "/terms-of-use" }}
    />
  );
}
