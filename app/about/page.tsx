import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { about, home, school, seo } from "@/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { InPageNav } from "@/components/ui/InPageNav";
import { Facilities, HeadMessage, Leadership, Story, Values } from "@/components/about/AboutSections";
import { VisitStrip } from "@/components/sections/VisitStrip";

export const metadata: Metadata = pageMetadata({ ...seo.about, path: "/about" });

export default function AboutPage() {
  return (
    <>
      <PageHeader intro={about.intro} crumb="About us" />
      <InPageNav
        links={[
          { label: "Our story", href: "#story" },
          { label: "Headteacher's welcome", href: "#headteacher" },
          { label: "Values", href: "#values" },
          { label: "Leadership", href: "#leadership" },
          { label: "Facilities", href: "#facilities" },
        ]}
      />
      <Story />
      <HeadMessage />
      <Values />
      <Leadership />
      <Facilities />
      <VisitStrip content={home.visit} school={school} above="ivory" />
    </>
  );
}
