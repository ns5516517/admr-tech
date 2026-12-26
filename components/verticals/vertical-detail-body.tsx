import Image from "next/image";
import { PixelReveal } from "@/components/pixel-reveal";
import type { Vertical } from "@/lib/verticals";

export function VerticalDetailBody({ vertical }: { vertical: Vertical }) {
  return (
    <section
      aria-label={`${vertical.title} details`}
      className="bg-background py-[clamp(2.5rem,5.5vw,4.5rem)] text-foreground"
    >
      <div className="container mx-auto px-[clamp(0.75rem,2vw,1.5rem)]">
        <div className="mx-auto flex max-w-4xl flex-col gap-[clamp(2.25rem,4.5vw,3.75rem)]">
          <PixelReveal
            maskClassName="bg-background"
            cellSize={56}
            className="relative aspect-16/10 w-full overflow-hidden rounded-[clamp(1rem,2vw,1.5rem)] bg-card"
          >
            <Image
              src={vertical.image}
              alt={vertical.title}
              fill
              sizes="(min-width: 1024px) 896px, 100vw"
              className="object-cover object-center"
            />
          </PixelReveal>
          {/* Backend HTML is static local content here; sanitize server-side when wired to a CMS. */}
          <article
            className="typeset typeset-vertical max-w-none"
            dangerouslySetInnerHTML={{ __html: vertical.contentHtml }}
          />

          <PixelReveal
            maskClassName="bg-background"
            cellSize={56}
            className="relative aspect-16/10 w-full overflow-hidden rounded-[clamp(1rem,2vw,1.5rem)] bg-card"
          >
            <Image
              src={vertical.image}
              alt={vertical.title}
              fill
              sizes="(min-width: 1024px) 896px, 100vw"
              className="object-cover object-center"
            />
          </PixelReveal>
        </div>
      </div>
    </section>
  );
}
