import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { contact, school, seo } from "@/content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactDetails, Portals, VisitBooking } from "@/components/contact/ContactSections";

export const metadata: Metadata = pageMetadata({ ...seo.contact, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <PageHeader intro={contact.intro} variant="band" crumb="Contact">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink link={{ label: `Call ${school.phones[0].display}`, href: `tel:${school.phones[0].tel}` }} variant="accent" icon="phone" />
          <ButtonLink
            link={{ label: `WhatsApp ${school.whatsapp.display}`, href: `https://wa.me/${school.whatsapp.e164}`, external: true }}
            variant="outline-light"
            icon="whatsapp"
          />
          <ButtonLink link={{ label: "Book a visit", href: "#visit" }} variant="outline-light" icon="calendar" />
        </div>
      </PageHeader>
      <ContactDetails />
      <VisitBooking />
      <Portals />
    </>
  );
}
