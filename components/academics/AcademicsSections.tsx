import { academics, stages } from "@/content";
import type { Stage } from "@/content/types";
import { DataRows } from "@/components/ui/DataRows";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, Section, SectionHeader } from "@/components/ui/Layout";
import { SmartImage } from "@/components/ui/SmartImage";

/** Stage picker in the header band. */
export function StagePicker() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-card bg-white/15 sm:grid-cols-3">
      {stages.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="group flex h-full items-center justify-between gap-4 bg-brand p-5 transition-colors hover:bg-brand-deep sm:p-6">
            <span>
              <span className="block font-display text-2xl font-semibold text-white">{s.name}</span>
              <span className="text-[0.9375rem] text-white/75">
                {s.ages} · {s.classes[0]} to {s.classes[s.classes.length - 1]}
              </span>
            </span>
            <Icon name="arrow-right" className="h-5 w-5 shrink-0 rotate-90 text-accent transition-transform group-hover:translate-y-0.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Curriculum() {
  const c = academics.curriculum;
  return (
    <Section id="curriculum" labelledBy="curriculum-heading">
      <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 id="curriculum-heading" className="mt-3 text-[2rem] sm:text-[2.5rem]">
            {c.heading}
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed lg:pt-9">
          {c.paragraphs.map((p) => (
            <p key={p.slice(0, 30)}>{p}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}

/** One stage in detail: alternating photo split, then subjects beside a typical day. */
export function StageDetail({ stage, index }: { stage: Stage; index: number }) {
  const flip = index % 2 === 1;
  const headingId = `${stage.id}-heading`;
  return (
    <Section tone={flip ? "white" : "ivory"} id={stage.id} labelledBy={headingId}>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <SmartImage
          slot={stage.imageSlot}
          sizes="(min-width: 1024px) 600px, 100vw"
          className={`rounded-card ${flip ? "lg:order-2" : ""}`}
        />
        <div>
          <Eyebrow>{stage.ages}</Eyebrow>
          <h2 id={headingId} className="mt-3 text-[2.25rem] sm:text-[2.75rem]">
            {stage.name}
          </h2>
          {stage.details.map((p) => (
            <p key={p.slice(0, 30)} className="mt-4 leading-relaxed">
              {p}
            </p>
          ))}
          <ul aria-label={`Classes in ${stage.name}`} className="mt-6 flex flex-wrap gap-2">
            {stage.classes.map((c) => (
              <li key={c} className={`rounded-full px-3 py-1 text-sm font-medium text-brand ${flip ? "bg-ivory" : "bg-white"}`}>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="text-[1.5rem]">Subjects</h3>
          <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
            {stage.subjects.map((s) => (
              <li key={s} className="flex items-start gap-2.5 border-t border-border py-3">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-[1.5rem]">A typical day</h3>
          <DataRows
            className="mt-4"
            labelWidth="grid-cols-[4.5rem_1fr] sm:grid-cols-[4.5rem_1fr]"
            rows={stage.day.map((d) => ({
              key: d.time,
              label: <time className="tabular-nums">{d.time}</time>,
              value: d.activity,
            }))}
          />
        </div>
      </div>
    </Section>
  );
}

/** BECE preparation: four numbered points with a gold rule. */
export function Bece() {
  const b = academics.bece;
  return (
    <Section id="bece" labelledBy="bece-heading">
      <SectionHeader id="bece-heading" eyebrow={b.eyebrow} heading={b.heading} intro={b.intro} />
      <ol className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {b.items.map((item, i) => (
          <li key={item.title} className="border-l-4 border-accent pl-6">
            <p aria-hidden="true" className="font-display text-sm font-semibold tracking-[0.12em] text-terracotta-ink uppercase">
              Step {i + 1}
            </p>
            <h3 className="mt-1 text-[1.375rem]">{item.title}</h3>
            <p className="mt-2 text-muted">{item.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** The rhythm of a term (timeline), then how we report to parents. */
export function Assessment() {
  const a = academics.assessment;
  return (
    <Section tone="ivory" id="assessment" labelledBy="assessment-heading">
      <SectionHeader id="assessment-heading" eyebrow={a.eyebrow} heading={a.heading} intro={a.intro} />
      <ol className="relative grid gap-6 border-l-2 border-border pl-8 lg:grid-cols-6 lg:gap-4 lg:border-t-2 lg:border-l-0 lg:pt-8 lg:pl-0">
        {a.term.map((t) => (
          <li key={t.when} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[41px] h-4 w-4 rounded-full border-4 border-ivory bg-accent lg:-top-[41px] lg:left-0"
            />
            <p className="font-display text-lg font-semibold text-brand">{t.when}</p>
            <p className="mt-1 text-[0.9375rem] text-muted">{t.what}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {a.reports.map((r) => (
          <div key={r.title} className="border-t-2 border-brand pt-5">
            <h3 className="text-[1.3125rem]">{r.title}</h3>
            <p className="mt-2 text-[0.9375rem] text-muted">{r.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Achievements() {
  const a = academics.achievements;
  return (
    <Section id="achievements" labelledBy="achievements-heading">
      <div className="grid gap-8 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div>
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h2 id="achievements-heading" className="mt-3 text-[2rem] sm:text-[2.5rem]">
            {a.heading}
          </h2>
          {a.sample && <p className="mt-4 text-sm text-muted">Sample achievements for this demonstration site.</p>}
        </div>
        <DataRows
          labelWidth="grid-cols-[4rem_1fr] sm:grid-cols-[5rem_1fr]"
          rows={a.items.map((item) => ({
            key: item.text,
            label: <span className="font-display text-lg">{item.year}</span>,
            value: item.text,
          }))}
        />
      </div>
    </Section>
  );
}
