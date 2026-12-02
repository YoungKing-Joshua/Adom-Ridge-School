import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { home, latestNews, results, school, stages, seo } from "@/content";
import { Hero } from "@/components/sections/Hero";
import { QuickLinks } from "@/components/sections/QuickLinks";
import { HeadWelcome } from "@/components/sections/HeadWelcome";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { StageTeasers } from "@/components/sections/StageTeasers";
import { ResultsBand } from "@/components/sections/ResultsBand";
import { NewsTeasers } from "@/components/sections/NewsTeasers";
import { VisitStrip } from "@/components/sections/VisitStrip";

const on = (section: { enabled?: boolean }) => section.enabled !== false;

export const metadata: Metadata = pageMetadata({ ...seo.home, path: "/", absoluteTitle: true });

/** Home: composition only. Every word and fact comes from content/. */
export default function HomePage() {
  const showNews = on(home.news);
  return (
    <>
      {on(home.hero) && <Hero content={home.hero} />}
      {on(home.quickLinks) && <QuickLinks content={home.quickLinks} />}
      {on(home.welcome) && <HeadWelcome content={home.welcome} />}
      {on(home.whyChoose) && <WhyChoose content={home.whyChoose} />}
      {on(home.stages) && <StageTeasers content={home.stages} stages={stages} />}
      {on(home.results) && school.features.results && <ResultsBand link={home.results.link} results={results} />}
      {showNews && <NewsTeasers content={home.news} posts={latestNews(3)} />}
      {on(home.visit) && <VisitStrip content={home.visit} school={school} above={showNews ? "ivory" : "white"} />}
    </>
  );
}
