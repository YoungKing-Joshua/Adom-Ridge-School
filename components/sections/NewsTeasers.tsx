import Link from "next/link";
import type { HomeContent, NewsPost } from "@/content/types";
import { formatDate } from "@/lib/format";
import { Section, SectionHeader } from "@/components/ui/Layout";
import { PostThumb } from "@/components/news/PostThumb";

function Meta({ post }: { post: NewsPost }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 text-sm">
      <span className="font-bold tracking-[0.12em] text-terracotta-ink uppercase">{post.category}</span>
      <time dateTime={post.date} className="text-muted">
        {formatDate(post.date)}
      </time>
    </p>
  );
}

const stretched = "after:absolute after:inset-0 focus-visible:outline-none";
const cardFocus = "outline-offset-4 outline-accent has-[a:focus-visible]:outline-3";

/** Asymmetric: one lead story plus two compact items, so it never reads as another card grid. */
export function NewsTeasers({ content, posts }: { content: HomeContent["news"]; posts: NewsPost[] }) {
  const [lead, ...rest] = posts;
  if (!lead) return null;
  return (
    <Section tone="ivory" labelledBy="news-heading">
      <SectionHeader id="news-heading" eyebrow={content.eyebrow} heading={content.heading} link={content.link} />
      <div className="grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <article className={`group relative rounded-card ${cardFocus}`}>
          <PostThumb post={lead} sizes="(min-width: 1024px) 680px, 100vw" className="rounded-card" />
          <div className="mt-5">
            <Meta post={lead} />
            <h3 className="mt-2 text-[1.625rem] sm:text-[2rem]">
              <Link href={`/news/${lead.slug}`} className={`group-hover:underline decoration-accent decoration-2 underline-offset-4 ${stretched}`}>
                {lead.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-[60ch] text-muted">{lead.excerpt}</p>
          </div>
        </article>

        <ul className="self-start divide-y divide-border border-y border-border lg:border-t-0">
          {rest.map((post) => (
            <li key={post.slug}>
              <article className={`group relative grid grid-cols-[112px_1fr] gap-5 py-6 sm:grid-cols-[160px_1fr] lg:first:pt-0 ${cardFocus}`}>
                <PostThumb post={post} sizes="160px" className="rounded-[10px]" />
                <div>
                  <Meta post={post} />
                  <h3 className="mt-1.5 text-[1.1875rem] leading-snug">
                    <Link href={`/news/${post.slug}`} className={`group-hover:underline decoration-accent decoration-2 underline-offset-4 ${stretched}`}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 hidden text-[0.9375rem] leading-relaxed text-muted sm:block">{post.excerpt}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
