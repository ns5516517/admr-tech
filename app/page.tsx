import { HeroSection } from "@/components/homepage/hero-section";
import { MarqueeBand } from "@/components/homepage/marquee-band";
import { WhoWeAreSection } from "@/components/homepage/who-we-are-section";
import { EcosystemSection } from "@/components/homepage/ecosystem-section";
import { Media360Section } from "@/components/homepage/media-360-section";
import { WhyAdmrSection } from "@/components/homepage/why-admr-section";
import { InActionSection } from "@/components/homepage/in-action-section";
import { SectorsSection } from "@/components/homepage/sectors-section";
import { ClientsSection } from "@/components/homepage/clients-section";
import { PurposeSection } from "@/components/homepage/purpose-section";
import { CtaSection } from "@/components/homepage/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeBand />
      <WhoWeAreSection />
      <EcosystemSection />
      <Media360Section />
      <WhyAdmrSection />
      <InActionSection />
      <SectorsSection />
      <ClientsSection />
      <PurposeSection />
      <CtaSection />
    </>
  );
}
