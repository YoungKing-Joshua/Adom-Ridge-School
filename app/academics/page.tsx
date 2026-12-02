import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { academics, home, results, school, stages, seo } from "@/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { InPageNav } from "@/components/ui/InPageNav";
import {
  Achievements,
  Assessment,
  Bece,
  Curriculum,
  StageDetail,
  StagePicker,
} from "@/components/academics/AcademicsSections";
import { ResultsBand } from "@/components/sections/ResultsBand";
import { VisitStrip } from "@/components/sections/VisitStrip";

export const metadata: Metadata = pageMetadata({ ...seo.academics, path: "/academics" });

export default function AcademicsPage() {
  const showResults = school.features.results;
  return (
    <>
      <PageHeader intro={academics.intro} variant="band" crumb="Academics">
        <StagePicker />
      </PageHeader>
      <InPageNav
        links={[
          { label: "Curriculum", href: "#curriculum" },
          ...stages.map((s) => ({ label: s.name, href: `#${s.id}` })),
          { label: "BECE", href: "#bece" },
          { label: "Assessment", href: "#assessment" },
          ...(showResults ? [{ label: "Results", href: "#results" }] : []),
        ]}
      />
      <Curriculum />
      {stages.map((s, i) => (
        <StageDetail key={s.id} stage={s} index={i} />
      ))}
      <Bece />
      <Assessment />
      {showResults && <ResultsBand results={results} id="results" />}
      <Achievements />
      <VisitStrip content={home.visit} school={school} above="white" />
    </>
  );
}
