import Link from "next/link";
import { events, latestNews, newsPage } from "@/content";
import type { NewsPost } from "@/content/types";
import { formatDate } from "@/lib/format";
import { TermDatesTable } from "@/components/sections/TermDatesTable";
import { Eyebrow, Section, SectionHeader } from "@/components/ui/Layout";
import { PostThumb } from "./PostThumb";

export function PostMeta({ post, className = "" }: { post: NewsPost; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 text-sm ${className}`}>
      <span className="font-bold tracking-[0.12em] text-terracotta-ink uppercase">{post.category}</span>
      <time dateTime={post.date} className="text-muted">
        {formatDate(post.date)}
      </time>
    </p>
  );
}

const stretched = "after:absolute after:inset-0 focus-visible:outline-none";
const cardFocus = "outline-offset-4 outline-accent has-[a:focus-visible]:outline-3";
const titleHover = "decoration-accent decoration-2 underline-offset-4 group-hover:underline";

/** Featured story as a wide split, then the rest as rows (not a uniform card grid). */
export function NewsList() {
  const [featured, ...rest] = latestNews();
  return (
    <Section id="latest" labelledBy="latest-heading">
      <h2 id="latest-heading" className="sr-only">
        Latest news
      </h2>
      {featured && (
        <article className={`group relative grid gap-6 rounded-card lg:grid-cols-[7fr_5fr] lg:items-center lg:gap-12 ${cardFocus}`}>
          <PostThumb post={featured} sizes="(min-width: 1024px) 700px, 100vw" className="rounded-card" />
          <div>
            <PostMeta post={featured} />
            <h3 className="mt-3 text-[1.875rem] sm:text-[2.375rem]">
              <Link href={`/news/${featured.slug}`} className={`${titleHover} ${stretched}`}>
                {featured.title}
              </Link>
            </h3>
            <p className="mt-4 text-lg text-muted">{featured.excerpt}</p>
            <p aria-hidden="true" className="mt-5 font-bold text-brand">
              Read the story →
            </p>
          </div>
        </article>
      )}

      <ul className="mt-14 grid gap-x-12 border-t border-border lg:grid-cols-2">
        {rest.map((post) => (
          <li key={post.slug} className="border-b border-border">
            <article className={`group relative grid grid-cols-[96px_1fr] gap-5 py-6 sm:grid-cols-[150px_1fr] ${cardFocus}`}>
              <PostThumb post={post} sizes="150px" className="rounded-[10px]" />
              <div>
                <PostMeta post={post} />
                <h3 className="mt-1.5 text-[1.1875rem] leading-snug">
                  <Link href={`/news/${post.slug}`} className={`${titleHover} ${stretched}`}>
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 hidden text-[0.9375rem] leading-relaxed text-muted sm:block">{post.excerpt}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function TermDates() {
  const t = newsPage.termDates;
  return (
    <Section tone="ivory" id="term-dates" labelledBy="term-dates-heading">
      <SectionHeader id="term-dates-heading" eyebrow={t.eyebrow} heading={t.heading} intro={t.intro} />
      <TermDatesTable />
      <p className="mt-4 text-[0.9375rem] text-muted">{t.note}</p>
    </Section>
  );
}

const monthKey = (iso: string) => iso.slice(0, 7);

/** Calendar list grouped by month, with a date block for each event. */
export function EventsList() {
  const e = newsPage.events;
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
  const months = [...new Set(sorted.map((ev) => monthKey(ev.date)))];
  return (
    <Section id="events" labelledBy="events-heading">
      <div className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div>
          <Eyebrow>{e.eyebrow}</Eyebrow>
          <h2 id="events-heading" className="mt-3 text-[2rem] sm:text-[2.5rem]">
            {e.heading}
          </h2>
          {e.intro && <p className="mt-4 text-lg text-muted">{e.intro}</p>}
        </div>
        <div className="space-y-10">
          {months.map((m) => (
            <section key={m} aria-labelledby={`month-${m}`}>
              <h3 id={`month-${m}`} className="font-sans text-sm font-bold tracking-[0.14em] text-terracotta-ink uppercase">
                {formatDate(`${m}-01`, { day: undefined })}
              </h3>
              <ul className="mt-3 divide-y divide-border border-y border-border">
                {sorted
                  .filter((ev) => monthKey(ev.date) === m)
                  .map((ev) => (
                    <li key={ev.date + ev.title} className="grid grid-cols-[4.5rem_1fr] gap-5 py-4">
                      <time dateTime={ev.date} className="flex flex-col items-center justify-center rounded-btn bg-ivory py-2 text-brand">
                        <span className="font-display text-[1.75rem] leading-none font-semibold">{Number(ev.date.slice(8, 10))}</span>
                        <span className="mt-1 text-xs font-bold tracking-wider uppercase">
                          {formatDate(ev.date, { weekday: "short", day: undefined, month: undefined, year: undefined })}
                        </span>
                      </time>
                      <div>
                        <p className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-[1.1875rem] font-semibold text-brand">{ev.title}</span>
                          {ev.closed && (
                            <span className="rounded bg-brand px-2 py-0.5 text-xs font-bold tracking-wide text-white uppercase">
                              School closed
                            </span>
                          )}
                        </p>
                        <p className="mt-1 text-[0.9375rem] text-muted">
                          {ev.endDate && <>Until {formatDate(ev.endDate, { weekday: "short", year: undefined })} · </>}
                          {ev.time && <>{ev.time} · </>}
                          {ev.audience}
                          {ev.note && <> · {ev.note}</>}
                        </p>
                      </div>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Section>
  );
}
