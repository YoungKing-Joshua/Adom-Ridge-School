import type { HomeContent } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, Section } from "@/components/ui/Layout";
import { SmartImage } from "@/components/ui/SmartImage";

/** Not a card grid: a 2×2 list with hairline rules, beside a photo. */
export function WhyChoose({ content }: { content: HomeContent["whyChoose"] }) {
  return (
    <Section tone="ivory" labelledBy="why-heading">
      <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div>
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <h2 id="why-heading" className="mt-3 max-w-xl text-[2rem] sm:text-[2.5rem]">
            {content.heading}
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">{content.intro}</p>

          <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {content.points.map((pt) => (
              <li key={pt.title} className="border-t border-border py-6">
                <Icon name={pt.icon} className="h-8 w-8 text-brand" />
                <h3 className="mt-3 text-[1.25rem]">{pt.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{pt.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Phone 4:3, tablet a wide 16:9 band, desktop stretches to the text column's height */}
        <SmartImage
          slot={content.imageSlot}
          layout="fill"
          sizes="(min-width: 1024px) 480px, 100vw"
          className="aspect-[4/3] rounded-card md:aspect-[16/9] lg:aspect-auto lg:min-h-[420px]"
          focus="50% 30%"
        />
      </div>
    </Section>
  );
}
