import { about, school } from "@/content";
import { Eyebrow, Section, SectionHeader } from "@/components/ui/Layout";
import { SmartImage } from "@/components/ui/SmartImage";

/** Story paragraphs beside a vertical milestone timeline. */
export function Story() {
  const { story } = about;
  return (
    <Section tone="ivory" id="story" labelledBy="story-heading">
      <div className="grid gap-12 lg:grid-cols-[6fr_5fr] lg:gap-20">
        <div>
          <Eyebrow>{story.eyebrow}</Eyebrow>
          <h2 id="story-heading" className="mt-3 text-[2rem] sm:text-[2.5rem]">
            {story.heading}
          </h2>
          {story.paragraphs.map((p) => (
            <p key={p.slice(0, 30)} className="mt-5 max-w-[62ch] text-lg leading-relaxed">
              {p}
            </p>
          ))}
        </div>
        <ol aria-label="Milestones" className="relative border-l-2 border-border pl-8">
          {story.milestones.map((m) => (
            <li key={m.year} className="relative pb-8 last:pb-0">
              <span aria-hidden="true" className="absolute top-1.5 -left-[41px] h-4 w-4 rounded-full border-4 border-ivory bg-accent" />
              <p className="font-display text-2xl leading-none font-semibold text-brand">{m.year}</p>
              <p className="mt-2 text-muted">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** The headteacher's full message, set as a letter. */
export function HeadMessage() {
  const msg = about.headMessage;
  return (
    <Section id="headteacher" labelledBy="head-heading">
      <div className="grid gap-10 md:grid-cols-[minmax(0,260px)_1fr] lg:grid-cols-[320px_1fr] lg:gap-20">
        <div className="md:sticky md:top-36 md:self-start">
          <SmartImage slot={msg.imageSlot} sizes="(min-width: 768px) 320px, 70vw" className="max-w-[280px] rounded-card md:max-w-none" />
          <p className="mt-4 font-bold">{school.headteacher.name}</p>
          <p className="text-[0.9375rem] text-muted">
            {school.headteacher.role}, {school.name}
          </p>
        </div>
        <article className="max-w-[64ch]">
          <Eyebrow>{msg.eyebrow}</Eyebrow>
          <h2 id="head-heading" className="mt-3 text-[2rem] sm:text-[2.5rem]">
            {msg.heading}
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed">
            {msg.paragraphs.map((p, i) => (
              <p
                key={p.slice(0, 30)}
                className={
                  i === 0
                    ? "first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-[4.25rem] first-letter:leading-[0.8] first-letter:font-semibold first-letter:text-brand"
                    : ""
                }
              >
                {p}
              </p>
            ))}
          </div>
          <p className="mt-10 border-t border-border pt-6 font-display text-2xl font-semibold text-brand">
            {school.headteacher.name}
          </p>
          <p className="text-muted">{school.headteacher.role}</p>
        </article>
      </div>
    </Section>
  );
}

/** Values on a brand-green band, numbered in large serif numerals. */
export function Values() {
  const { values } = about;
  return (
    <Section tone="brand" id="values" labelledBy="values-heading">
      <div className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div>
          <Eyebrow tone="dark">{values.eyebrow}</Eyebrow>
          <h2 id="values-heading" className="mt-3 text-[2.5rem] text-white sm:text-[3.25rem]">
            {values.heading}
          </h2>
          <p className="mt-5 text-lg text-white/80">{values.intro}</p>
        </div>
        <ol className="divide-y divide-white/15 border-y border-white/15">
          {values.items.map((v, i) => (
            <li key={v.name} className="grid grid-cols-[3rem_1fr] gap-4 py-6 sm:grid-cols-[4rem_10rem_1fr] sm:gap-6">
              <span aria-hidden="true" className="font-display text-[2.25rem] leading-none font-semibold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[1.5rem] text-white">{v.name}</h3>
              <p className="col-start-2 text-white/85 sm:col-start-auto">{v.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

const initials = (name: string) =>
  name
    .replace(/^(Mr|Mrs|Ms|Dr|Rev)\.?\s+/i, "")
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/**
 * Leadership as rows with monograms rather than stock portraits: stock photos of people
 * must never be presented as a school's real staff. Swap in real portraits later if wanted.
 */
export function Leadership() {
  const { leadership, staff } = about;
  return (
    <Section id="leadership" labelledBy="leadership-heading">
      <SectionHeader id="leadership-heading" eyebrow={leadership.eyebrow} heading={leadership.heading} intro={leadership.intro} />
      <ul className="grid gap-x-12 md:grid-cols-2">
        {leadership.people.map((p) => (
          <li key={p.name} className="flex gap-5 border-t border-border py-6">
            <span
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ivory font-display text-lg font-semibold text-brand ring-1 ring-border"
            >
              {initials(p.name)}
            </span>
            <div>
              <p className="eyebrow">{p.role}</p>
              <h3 className="mt-1 text-[1.375rem]">{p.name}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{p.bio}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-12 rounded-card bg-ivory p-6 sm:p-8">
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {staff.stats.map((s) => (
            <div key={s.label}>
              <dd className="font-display text-[2.5rem] leading-none font-semibold text-brand">{s.value}</dd>
              <dt className="mt-2 text-[0.9375rem] text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
        {staff.sample && <p className="mt-6 text-sm text-muted">{staff.note}</p>}
      </div>
    </Section>
  );
}

/** Photo mosaic for facilities that have photos, then a hairline list for the rest. */
export function Facilities() {
  const { facilities } = about;
  const withPhoto = facilities.items.filter((f) => f.imageSlot);
  const textOnly = facilities.items.filter((f) => !f.imageSlot);
  return (
    <Section tone="ivory" id="facilities" labelledBy="facilities-heading">
      <SectionHeader id="facilities-heading" eyebrow={facilities.eyebrow} heading={facilities.heading} intro={facilities.intro} />
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-[7fr_5fr] lg:grid-rows-2">
        {withPhoto.map((f, i) => (
          <li key={f.name} className={`relative flex flex-col ${i === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}`}>
            <SmartImage
              slot={f.imageSlot}
              layout="fill"
              sizes={i === 0 ? "(min-width: 1024px) 700px, 100vw" : "(min-width: 1024px) 500px, (min-width: 768px) 50vw, 100vw"}
              className={`rounded-card ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:min-h-[360px] lg:flex-1" : "aspect-[16/10]"}`}
            />
            <div className="mt-3">
              <h3 className="text-[1.375rem]">{f.name}</h3>
              <p className="mt-1 text-[0.9375rem] text-muted">{f.text}</p>
            </div>
          </li>
        ))}
      </ul>
      {textOnly.length > 0 && (
        <ul className="mt-12 grid gap-x-10 md:grid-cols-3">
          {textOnly.map((f) => (
            <li key={f.name} className="border-t-2 border-brand py-5">
              <h3 className="text-[1.25rem]">{f.name}</h3>
              <p className="mt-2 text-[0.9375rem] text-muted">{f.text}</p>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
