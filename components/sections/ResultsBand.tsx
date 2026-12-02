import type { Link, ResultsBlock } from "@/content/types";
import { Eyebrow, Section } from "@/components/ui/Layout";
import { TextLink } from "@/components/ui/TextLink";

/** Brand-green band with large serif numerals in accent. Used on Home and Academics. */
export function ResultsBand({ results, link, id }: { results: ResultsBlock; link?: Link; id?: string }) {
  return (
    <Section tone="brand" id={id} labelledBy="results-heading">
      <div className="grid gap-12 lg:grid-cols-[4fr_7fr] lg:items-center lg:gap-16">
        <div>
          <Eyebrow tone="dark">{results.eyebrow}</Eyebrow>
          <h2 id="results-heading" className="mt-3 text-[2rem] text-white sm:text-[2.5rem]">
            {results.heading}
          </h2>
          <p className="mt-4 text-lg text-white/80">{results.intro}</p>
          {link && <TextLink link={link} tone="dark" className="mt-6" />}
        </div>

        <div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card bg-white/15">
            {results.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end bg-brand p-6 sm:p-8">
                <dt className="mt-2 text-[0.9375rem] leading-snug text-white/85">{s.label}</dt>
                <dd className="font-display text-[3rem] leading-none font-semibold text-accent sm:text-[4.25rem]">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
          {results.sample && (
            <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
              <span className="rounded border border-white/30 px-1.5 py-0.5 text-[0.6875rem] font-bold tracking-wider uppercase">
                Sample
              </span>
              {results.footnote}
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
