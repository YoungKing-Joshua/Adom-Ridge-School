import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { admissions, seo } from "@/content";
import { PageHeader } from "@/components/ui/PageHeader";
import { InPageNav } from "@/components/ui/InPageNav";
import {
  AdmissionsFacts,
  Apply,
  Documents,
  Faq,
  Fees,
  Prospectus,
  Steps,
} from "@/components/admissions/AdmissionsSections";

export const metadata: Metadata = pageMetadata({ ...seo.admissions, path: "/admissions" });

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader intro={admissions.intro} variant="band" crumb="Admissions">
        <AdmissionsFacts />
      </PageHeader>
      <InPageNav
        links={[
          { label: "How to apply", href: "#steps" },
          { label: "Documents", href: "#documents" },
          { label: "Fees", href: "#fees" },
          { label: "Questions", href: "#faq" },
          { label: "Prospectus", href: "#prospectus" },
          { label: "Apply online", href: "#apply" },
        ]}
      />
      <Steps />
      <Documents />
      <Fees />
      <Faq />
      <Prospectus />
      <Apply />
    </>
  );
}
