import type { Metadata } from "next";
import { school } from "@/content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Layout";

/** Shown when a no-JavaScript submission fails validation or is rate-limited. */
export const metadata: Metadata = { title: "Enquiry not sent", description: "Your enquiry could not be sent. Check the form, or call or WhatsApp the school office.", robots: { index: false } };

export default function EnquiryNotSentPage() {
  return (
    <Section labelledBy="not-sent-heading">
      <div className="max-w-2xl">
        <p className="eyebrow">Enquiry not sent</p>
        <h1 id="not-sent-heading" className="mt-3 text-[2.25rem] sm:text-[2.75rem]">
          Sorry, we couldn&apos;t send your enquiry
        </h1>
        <p className="mt-4 text-lg text-muted">
          Some details were missing or not in the right format, or too many enquiries were sent from your connection
          in a short time. Please go back and check the form, or contact us directly.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink link={{ label: "Try the form again", href: "/admissions#apply" }} variant="accent" />
          <ButtonLink link={{ label: `Call ${school.phones[0].display}`, href: `tel:${school.phones[0].tel}` }} variant="outline" icon="phone" />
          <ButtonLink
            link={{ label: "WhatsApp us", href: `https://wa.me/${school.whatsapp.e164}`, external: true }}
            variant="outline"
            icon="whatsapp"
          />
        </div>
      </div>
    </Section>
  );
}
