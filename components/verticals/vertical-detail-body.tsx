import Image from "next/image";
import { Reveal } from "@/components/pixel-reveal";
import type { Vertical } from "@/lib/verticals";

export function VerticalDetailBody({ vertical }: { vertical: Vertical }) {
  return (
    <section
      aria-label={`${vertical.title} details`}
      className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        <div className="flex w-full flex-col gap-[clamp(2.25rem,4.5vw,3.75rem)]">
          <Reveal
            maskClassName="bg-background"
            cellSize={56}
            className="relative h-[clamp(13rem,30vw,26rem)] w-full overflow-hidden rounded-[clamp(1rem,2vw,1.5rem)] bg-card"
          >
            <Image
              src={vertical.image}
              alt={vertical.title}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </Reveal>
          {/* Backend HTML is static local content here; sanitize server-side when wired to a CMS. */}
          <article
            className="typeset typeset-vertical max-w-none"
            dangerouslySetInnerHTML={{ __html: vertical.contentHtml }}
          />

          <Reveal
            maskClassName="bg-background"
            cellSize={56}
            className="relative h-[clamp(13rem,30vw,26rem)] w-full overflow-hidden rounded-[clamp(1rem,2vw,1.5rem)] bg-card"
          >
            <Image
              src={vertical.image}
              alt={vertical.title}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
