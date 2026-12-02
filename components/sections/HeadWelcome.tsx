import type { HomeContent } from "@/content/types";
import { Eyebrow, Section } from "@/components/ui/Layout";
import { SmartImage } from "@/components/ui/SmartImage";
import { TextLink } from "@/components/ui/TextLink";

/** Split layout: portrait left, pull-quote and short excerpt right. Full message lives on /about. */
export function HeadWelcome({ content }: { content: HomeContent["welcome"] }) {
  return (
    <Section labelledBy="welcome-heading">
      <div className="grid items-start gap-10 md:grid-cols-[5fr_7fr] lg:items-center lg:gap-20">
        <div className="relative mx-auto w-full max-w-[400px] md:mx-0">
          {/* Offset ivory block: a quiet frame, not decoration for its own sake */}
          <div aria-hidden="true" className="absolute -right-4 -bottom-4 h-full w-full rounded-card bg-ivory sm:-right-5 sm:-bottom-5" />
          <SmartImage
            slot={content.imageSlot}
            sizes="(min-width: 768px) 400px, 90vw"
            className="relative rounded-card"
          />
        </div>

        <div>
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h2 id="welcome-heading" className="mt-3 text-[2rem] sm:text-[2.5rem]">
            {content.heading}
          </h2>
          <figure className="mt-7">
            <blockquote className="relative border-l-4 border-accent pl-6 font-display text-[1.375rem] leading-snug font-medium text-brand sm:text-[1.625rem]">
              <p>“{content.quote}”</p>
            </blockquote>
            <figcaption className="mt-5 pl-7">
              <span className="block font-bold text-text">{content.signOff.name}</span>
              <span className="text-[0.9375rem] text-muted">{content.signOff.role}</span>
            </figcaption>
          </figure>
          {content.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-6 max-w-[60ch] text-muted">
              {p}
            </p>
          ))}
          <TextLink link={content.link} className="mt-4" />
        </div>
      </div>
    </Section>
  );
}
