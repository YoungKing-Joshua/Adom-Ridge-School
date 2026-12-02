import { featureOn, schoolLife } from "@/content";
import { DataRows } from "@/components/ui/DataRows";
import { Section, SectionHeader } from "@/components/ui/Layout";
import { SmartImage } from "@/components/ui/SmartImage";

/** Clubs as a table on wide screens, stacked rows on phones. */
export function Clubs() {
  const c = schoolLife.clubs;
  return (
    <Section tone="ivory" id="clubs" labelledBy="clubs-heading">
      <SectionHeader id="clubs-heading" eyebrow={c.eyebrow} heading={c.heading} intro={c.intro} />
      <table className="hidden w-full border-collapse text-left md:table">
        <caption className="sr-only">Clubs, when they meet and who can join</caption>
        <thead>
          <tr className="border-b-2 border-brand text-sm tracking-wide text-brand uppercase">
            <th scope="col" className="py-3 pr-6 font-bold">Club</th>
            <th scope="col" className="py-3 pr-6 font-bold">Day</th>
            <th scope="col" className="py-3 pr-6 font-bold">Open to</th>
            <th scope="col" className="py-3 font-bold">What happens</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {c.items.map((club) => (
            <tr key={club.name} className="align-top">
              <th scope="row" className="py-4 pr-6 font-display text-lg font-semibold text-brand">{club.name}</th>
              <td className="py-4 pr-6 whitespace-nowrap">{club.when}</td>
              <td className="py-4 pr-6 whitespace-nowrap">{club.who}</td>
              <td className="py-4 text-muted">{club.text}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="divide-y divide-border border-y border-border md:hidden">
        {c.items.map((club) => (
          <li key={club.name} className="py-4">
            <h3 className="text-[1.25rem]">{club.name}</h3>
            <p className="mt-1 text-sm font-bold text-terracotta-ink">
              {club.when} · {club.who}
            </p>
            <p className="mt-1.5 text-[0.9375rem] text-muted">{club.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Houses() {
  const h = schoolLife.houses;
  return (
    <Section id="houses" labelledBy="houses-heading">
      <SectionHeader id="houses-heading" eyebrow={h.eyebrow} heading={h.heading} intro={h.intro} />
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-card bg-border lg:grid-cols-4">
        {h.items.map((house) => (
          <li key={house.name} className="bg-white p-6 sm:p-8">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand font-display text-xl font-semibold text-brand"
            >
              {house.name[0]}
            </span>
            <h3 className="mt-4 text-[1.75rem]">{house.name}</h3>
            <p className="mt-1 text-[0.9375rem] text-muted">
              <span className="font-bold text-text">{house.colour}</span> · {house.namedFor}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-muted">
        <span className="font-bold text-text">House competitions: </span>
        {h.competitions.join(" · ")}
      </p>
    </Section>
  );
}

/** The school year on a brand band. */
export function YearCalendar() {
  const c = schoolLife.calendar;
  return (
    <Section tone="brand" id="calendar" labelledBy="calendar-heading">
      <SectionHeader id="calendar-heading" eyebrow={c.eyebrow} heading={c.heading} tone="dark" />
      <ol className="grid gap-x-12 md:grid-cols-2">
        {c.items.map((e) => (
          <li key={e.name} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-white/15 py-5">
            <p className="pt-1 text-sm font-bold tracking-[0.12em] text-accent uppercase">{e.month}</p>
            <div>
              <h3 className="text-[1.3125rem] text-white">{e.name}</h3>
              <p className="mt-1 text-[0.9375rem] text-white/80">{e.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Trips() {
  const t = schoolLife.trips;
  return (
    <Section id="trips" labelledBy="trips-heading">
      <SectionHeader id="trips-heading" eyebrow={t.eyebrow} heading={t.heading} intro={t.intro} />
      <div className="grid gap-8 md:grid-cols-3">
        {t.items.map((group) => (
          <div key={group.stage} className="border-t-2 border-brand pt-5">
            <h3 className="text-[1.375rem]">{group.stage}</h3>
            <ul className="mt-3 space-y-2">
              {group.places.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

/**
 * Photo mosaic with varied tile sizes. The layout pattern below fits six photos;
 * extra photos fall back to standard tiles.
 */
const tileSpans = [
  "col-span-2 row-span-2", // large
  "row-span-2", // tall (suits a portrait photo)
  "",
  "",
  "col-span-2",
  "col-span-2",
];

export function Gallery() {
  const g = schoolLife.gallery;
  return (
    <Section tone="ivory" id="gallery" labelledBy="gallery-heading">
      <SectionHeader id="gallery-heading" eyebrow={g.eyebrow} heading={g.heading} />
      <ul className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:auto-rows-[220px] lg:grid-cols-4">
        {g.items.map((item, i) => (
          <li key={item.slot} className={`relative ${tileSpans[i] ?? ""}`}>
            <figure className="h-full">
              <SmartImage
                slot={item.slot}
                layout="fill"
                sizes={tileSpans[i]?.includes("col-span-2") ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 300px, 50vw"}
                className="h-full rounded-card"
                focus={item.focus}
              />
              <figcaption className="absolute bottom-3 left-3 rounded bg-white px-2.5 py-1 text-sm font-bold text-brand shadow-sm">
                {item.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Practical information. Items tied to a switched-off feature (e.g. boarding) are hidden. */
export function Practical() {
  const p = schoolLife.practical;
  const items = p.items.filter((i) => featureOn(i.feature));
  return (
    <Section id="practical" labelledBy="practical-heading">
      <SectionHeader id="practical-heading" eyebrow={p.eyebrow} heading={p.heading} />
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
        {items.map((item) => (
          <section key={item.id} id={item.id} aria-labelledby={`${item.id}-heading`} className="border-t-2 border-brand pt-6">
            <h3 id={`${item.id}-heading`} className="text-[1.5rem]">
              {item.title}
            </h3>
            {item.paragraphs.map((para) => (
              <p key={para.slice(0, 30)} className="mt-3 text-muted">
                {para}
              </p>
            ))}
            {item.rows && (
              <DataRows
                className="mt-5"
                labelWidth="sm:grid-cols-[8rem_1fr]"
                rows={item.rows.map((r) => ({ key: r.label, label: r.label, value: r.value }))}
              />
            )}
          </section>
        ))}
      </div>
    </Section>
  );
}
