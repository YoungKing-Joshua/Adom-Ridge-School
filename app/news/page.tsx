import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { newsPage, seo } from "@/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { InPageNav } from "@/components/ui/InPageNav";
import { EventsList, NewsList, TermDates } from "@/components/news/NewsSections";

export const metadata: Metadata = pageMetadata({ ...seo.news, path: "/news" });

export default function NewsPage() {
  return (
    <>
      <PageHeader intro={newsPage.intro} variant="band" crumb="News and events" />
      <InPageNav
        links={[
          { label: "Latest news", href: "#latest" },
          { label: "Term dates", href: "#term-dates" },
          { label: "Calendar", href: "#events" },
        ]}
      />
      <NewsList />
      <TermDates />
      <EventsList />
    </>
  );
}
