import type { HomeContent, School } from "@/content/types";
import { RidgeDivider } from "@/components/brand/RidgeDivider";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Layout";

/** Closing call to action. The ridge motif from the crest leads into the deep-green band and footer. */
export function VisitStrip({
  content,
  school,
  above = "ivory",
}: {
  content: HomeContent["visit"];
  school: School;
  /** Background of the section above, so the ridge sits on it cleanly. */
  above?: "ivory" | "white";
}) {
  return (
    <section aria-labelledby="visit-heading">
      <div className={above === "ivory" ? "bg-ivory" : "bg-white"}>
        <RidgeDivider fill="brand-deep" />
      </div>
      <div className="bg-brand-deep pt-10 pb-16 text-white sm:pt-12 lg:pb-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
          <div className="max-w-2xl">
            <h2 id="visit-heading" className="text-[2rem] text-white sm:text-[2.5rem]">
              {content.heading}
            </h2>
            <p className="mt-4 text-lg text-white/80">{content.text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <ButtonLink link={content.primary} variant="accent" icon="calendar" />
            <ButtonLink
              link={{ label: `Call ${school.phones[0].display}`, href: `tel:${school.phones[0].tel}` }}
              variant="outline-light"
              icon="phone"
            />
            <ButtonLink
              link={{ label: "WhatsApp us", href: `https://wa.me/${school.whatsapp.e164}`, external: true }}
              variant="outline-light"
              icon="whatsapp"
            />
          </div>
        </Container>
      </div>
    </section>
  );
}
