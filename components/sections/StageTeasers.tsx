import Link from "next/link";
import type { HomeContent, Stage } from "@/content/types";
import { Icon } from "@/components/ui/Icon";
import { Section, SectionHeader } from "@/components/ui/Layout";
import { SmartImage } from "@/components/ui/SmartImage";

/**
 * The one card row on the Home page. Stacked on phones, horizontal cards on tablets,
 * three columns on desktop. The whole card is clickable via the title link.
 */
export function StageTeasers({ content, stages }: { content: HomeContent["stages"]; stages: Stage[] }) {
  return (
    <Section labelledBy="stages-heading">
      <SectionHeader id="stages-heading" eyebrow={content.eyebrow} heading={content.heading} intro={content.intro} link={content.link} />
      <ul className="grid gap-6 lg:grid-cols-3">
        {stages.map((stage) => (
          <li
            key={stage.id}
            className="group relative grid overflow-hidden rounded-card border border-border bg-white outline-offset-4 outline-accent transition-shadow hover:shadow-panel has-[a:focus-visible]:outline-3 md:grid-cols-[2fr_3fr] lg:grid-cols-1 lg:grid-rows-[auto_1fr]"
          >
            {/* Tablet: photo fills the left column's full height; phone/desktop: 4:3 on top */}
            <SmartImage
              slot={stage.imageSlot}
              layout="fill"
              sizes="(min-width: 1024px) 400px, (min-width: 768px) 290px, 100vw"
              className="aspect-[4/3] md:aspect-auto md:min-h-[240px] lg:aspect-[4/3] lg:min-h-0"
            />
            <div className="flex flex-col p-6">
              <p className="eyebrow">{stage.ages}</p>
              <h3 className="mt-2 text-[1.625rem]">
                <Link
                  href={`/academics#${stage.id}`}
                  className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none"
                >
                  {stage.name}
                </Link>
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{stage.summary}</p>
              <ul aria-label={`Classes in ${stage.name}`} className="mt-5 flex flex-wrap gap-2">
                {stage.classes.map((c) => (
                  <li key={c} className="rounded-full bg-ivory px-3 py-1 text-sm font-medium text-brand">
                    {c}
                  </li>
                ))}
              </ul>
              <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-6 font-bold text-brand">
                {content.cardLinkLabel}
                <Icon name="arrow-right" className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
