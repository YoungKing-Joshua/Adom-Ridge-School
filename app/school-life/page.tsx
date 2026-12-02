import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { home, school, schoolLife, seo } from "@/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { InPageNav } from "@/components/ui/InPageNav";
import { Clubs, Gallery, Houses, Practical, Trips, YearCalendar } from "@/components/school-life/SchoolLifeSections";
import { VisitStrip } from "@/components/sections/VisitStrip";

export const metadata: Metadata = pageMetadata({ ...seo.schoolLife, path: "/school-life" });

export default function SchoolLifePage() {
  return (
    <>
      <PageHeader intro={schoolLife.intro} crumb="School life" />
      <InPageNav
        links={[
          { label: "Clubs", href: "#clubs" },
          { label: "Houses", href: "#houses" },
          { label: "Through the year", href: "#calendar" },
          { label: "Trips", href: "#trips" },
          { label: "Gallery", href: "#gallery" },
          { label: "Practical information", href: "#practical" },
        ]}
      />
      <Clubs />
      <Houses />
      <YearCalendar />
      <Trips />
      <Gallery />
      <Practical />
      <VisitStrip content={home.visit} school={school} above="white" />
    </>
  );
}
