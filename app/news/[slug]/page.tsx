import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, latestNews, news, school } from "@/content";
import { jsonLd, pageMetadata, siteUrl } from "@/lib/seo";
import { PostMeta } from "@/components/news/NewsSections";
import { Container } from "@/components/ui/Layout";
import { SmartImage } from "@/components/ui/SmartImage";
import { hasImage } from "@/lib/images";
import { TextLink } from "@/components/ui/TextLink";

/** One static page per post in content/news.ts. */
export function generateStaticParams() {
  return news.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return { title: "Story not found", robots: { index: false } };
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/news/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    // Posts with a photo share that photo; others use the default card.
    ...(hasImage(post.imageSlot)
      ? { image: { url: `/images/${post.imageSlot}.jpg`, width: 800, height: 600, alt: post.title } }
      : {}),
  });
}

export default async function NewsPostPage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = latestNews().filter((p) => p.slug !== slug).slice(0, 3);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url: `${siteUrl}/news/${post.slug}`,
    ...(hasImage(post.imageSlot) ? { image: `${siteUrl}/images/${post.imageSlot}.jpg` } : {}),
    publisher: { "@type": "School", name: school.name, url: siteUrl },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleLd)} />
      <article aria-labelledby="post-heading" className="bg-white pt-10 pb-16 sm:pt-12 lg:pb-24">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="text-muted underline-offset-4 hover:text-brand hover:underline">Home</Link>
              </li>
              <li aria-hidden="true" className="text-border">/</li>
              <li>
                <Link href="/news" className="text-muted underline-offset-4 hover:text-brand hover:underline">News</Link>
              </li>
              <li aria-hidden="true" className="text-border">/</li>
              <li aria-current="page" className="max-w-[28ch] truncate font-medium sm:max-w-[48ch]">
                {post.title}
              </li>
            </ol>
          </nav>

          <div className="mx-auto max-w-3xl">
            <PostMeta post={post} />
            <h1 id="post-heading" className="mt-3 text-[2.25rem] leading-[1.08] sm:text-[3rem]">
              {post.title}
            </h1>
            <p className="mt-5 text-xl text-muted">{post.excerpt}</p>
          </div>

          {hasImage(post.imageSlot) && (
            <SmartImage slot={post.imageSlot} sizes="(min-width: 1024px) 960px, 100vw" preload className="mx-auto mt-10 max-w-4xl rounded-card" />
          )}

          <div className="mx-auto mt-10 max-w-3xl space-y-5 text-lg leading-relaxed">
            {post.body.map((p) => (
              <p key={p.slice(0, 30)}>{p}</p>
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-3xl border-t border-border pt-6">
            <TextLink link={{ label: "All news and events", href: "/news" }} />
          </div>
        </Container>
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more-heading" className="section-y bg-ivory">
          <Container>
            <h2 id="more-heading" className="text-[1.75rem]">More from the school</h2>
            <ul className="mt-8 grid gap-x-10 md:grid-cols-3">
              {more.map((p) => (
                <li key={p.slug} className="border-t-2 border-brand py-5">
                  <PostMeta post={p} />
                  <h3 className="mt-2 text-[1.1875rem] leading-snug">
                    <Link href={`/news/${p.slug}`} className="underline-offset-4 hover:underline hover:decoration-accent">
                      {p.title}
                    </Link>
                  </h3>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
