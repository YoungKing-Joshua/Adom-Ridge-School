import type { HomeContent } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container, Eyebrow } from "@/components/ui/Layout";
import { SmartImage } from "@/components/ui/SmartImage";

/**
 * Photo-led hero: full-bleed photo with a white content card.
 * Mobile: card overlaps the bottom of the photo. Desktop: card sits on the photo,
 * on the side set in content so it never covers the subject.
 */
export function Hero({ content }: { content: HomeContent["hero"] }) {
  const right = content.cardSide === "right";
  return (
    <section aria-labelledby="hero-heading" className="relative bg-ivory lg:bg-white">
      <SmartImage
        slot={content.imageSlot}
        layout="fill"
        sizes="100vw"
        preload
        focus={content.imageFocus}
        className="h-[280px] sm:h-[400px] lg:h-[680px]"
      />
      {/* Desktop: card anchored above the quick-links overlap (56px) with room to spare */}
      <Container className="relative lg:absolute lg:inset-x-0 lg:bottom-[96px]">
        <div
          className={`relative -mt-14 rounded-card bg-white p-6 shadow-panel sm:-mt-20 sm:p-9 lg:mt-0 lg:max-w-[540px] ${
            right ? "lg:ml-auto" : ""
          }`}
        >
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h1
            id="hero-heading"
            className="mt-3 text-[2.125rem] leading-[1.06] sm:text-[2.875rem] lg:text-[3rem]"
          >
            {content.heading}
          </h1>
          <p className="mt-4 text-muted sm:text-lg">{content.text}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink link={content.primary} variant="accent" />
            <ButtonLink link={content.secondary} variant="outline" />
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-1 border-t border-border pt-5 text-sm font-medium text-muted">
            {content.facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
