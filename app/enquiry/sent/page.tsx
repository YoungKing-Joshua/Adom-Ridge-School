import type { Metadata } from "next";
import { enquiry, school } from "@/content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Layout";
import { DemoNotice } from "@/components/forms/DemoNotice";

/** Shown after an enquiry is sent without JavaScript (the enhanced form shows its own message). */
export const metadata: Metadata = { title: "Enquiry received", description: "Your enquiry has reached the admissions team. We reply within one working day.", robots: { index: false } };

export default function EnquirySentPage() {
  return (
    <Section labelledBy="sent-heading">
      <div className="max-w-2xl">
        <p className="eyebrow">Enquiry received</p>
        <h1 id="sent-heading" className="mt-3 text-[2.25rem] sm:text-[2.75rem]">
          Thank you. We have your enquiry.
        </h1>
        <p className="mt-4 text-lg text-muted">{enquiry.success.text}</p>
        <DemoNotice text={enquiry.demoNotice} className="mt-6" />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink link={{ label: `Call ${school.phones[0].display}`, href: `tel:${school.phones[0].tel}` }} variant="outline" icon="phone" />
          <ButtonLink link={{ label: "Back to the home page", href: "/" }} variant="brand" />
        </div>
      </div>
    </Section>
  );
}
