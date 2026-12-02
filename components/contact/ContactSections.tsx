import { contact, school } from "@/content";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, Section, SectionHeader } from "@/components/ui/Layout";
import type { IconName } from "@/content/types";

function Row({ icon, label, children }: { icon: IconName; label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[2.75rem_1fr] gap-4 border-t border-border py-5">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ivory text-brand">
        <Icon name={icon} className="h-[22px] w-[22px]" />
      </span>
      <div>
        <p className="text-sm font-bold tracking-[0.12em] text-terracotta-ink uppercase">{label}</p>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  );
}

const link =
  "inline-flex min-h-11 items-center font-bold text-brand underline decoration-border decoration-2 underline-offset-4 hover:decoration-accent";

/** Contact details beside the map panel and landmark directions. */
export function ContactDetails() {
  return (
    <Section id="details" labelledBy="details-heading">
      <h2 id="details-heading" className="sr-only">
        Contact details and directions
      </h2>
      <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <address className="not-italic">
          <Row icon="pin" label="Address">
            {school.address.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </Row>
          <Row icon="pin" label="Ghana Post GPS">
            <span className="font-display text-2xl font-semibold tracking-wide text-brand">{school.ghanaPostGps}</span>
          </Row>
          <Row icon="phone" label="Phone">
            {school.phones.map((p) => (
              <span key={p.tel} className="block">
                {p.label}:{" "}
                <a href={`tel:${p.tel}`} className={link}>
                  {p.display}
                </a>
              </span>
            ))}
          </Row>
          <Row icon="whatsapp" label="WhatsApp">
            <a href={`https://wa.me/${school.whatsapp.e164}`} target="_blank" rel="noopener noreferrer" className={link}>
              {school.whatsapp.display}
            </a>
            <span className="block text-[0.9375rem] text-muted">Usually the quickest way to reach us</span>
          </Row>
          <Row icon="mail" label="Email">
            <a href={`mailto:${school.email}`} className={`${link} text-[0.9375rem] [overflow-wrap:anywhere] sm:text-base`}>
              {school.email}
            </a>
          </Row>
          <Row icon="clock" label="Office hours">
            {school.officeHours.map((h) => (
              <span key={h.days} className="block">
                <span className="font-medium">{h.days}:</span> {h.hours}
              </span>
            ))}
          </Row>
        </address>

        <div>
          <MapPanel />
          <h3 className="mt-10 text-[1.5rem]">Finding us</h3>
          <ol className="mt-4 space-y-4">
            {school.directions.map((d, i) => (
              <li key={d.slice(0, 20)} className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                <span className="pt-1">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

/**
 * Map slot. By default a designed panel with a link out, so visitors don't load a
 * third-party map they didn't ask for. Set `school.map.embedUrl` to embed a live map.
 */
function MapPanel() {
  if (school.map.embedUrl) {
    return (
      <iframe
        src={school.map.embedUrl}
        title={`Map showing ${school.name}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="aspect-[4/3] w-full rounded-card border border-border"
      />
    );
  }
  return (
    <div className="relative overflow-hidden rounded-card border border-border bg-ivory">
      <svg aria-hidden="true" viewBox="0 0 600 340" className="block h-auto w-full">
        {/* Abstract contour lines: the ridge, not a real map */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M-20 ${250 - i * 34} Q 150 ${190 - i * 34} 300 ${238 - i * 34} T 620 ${222 - i * 34}`}
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="2"
          />
        ))}
        <path d="M-20 300 Q 160 250 300 292 T 620 280 V340 H-20Z" fill="var(--color-terracotta)" opacity="0.25" />
        <g transform="translate(300 150)">
          <circle r="34" fill="var(--color-accent)" opacity="0.25" />
          <path d="M0 18s-16-14-16-27a16 16 0 0 1 32 0c0 13-16 27-16 27Z" fill="var(--color-brand)" />
          <circle cy="-9" r="6" fill="var(--color-accent)" />
        </g>
      </svg>
      <div className="flex flex-col gap-4 border-t border-border bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="block font-bold">{school.name}</span>
          <span className="text-[0.9375rem] text-muted">
            {school.town}, {school.region} · <span className="whitespace-nowrap">GPS {school.ghanaPostGps}</span>
          </span>
        </p>
        <ButtonLink link={{ label: school.map.label, href: school.map.href, external: true }} variant="brand" icon="external" className="shrink-0" />
      </div>
    </div>
  );
}

/** Visit booking: brand band with the enquiry form preset to "Book a campus visit". */
export function VisitBooking() {
  const v = contact.visit;
  return (
    <Section tone="brand" id="visit" labelledBy="visit-heading">
      <div className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div>
          <Eyebrow tone="dark">{v.eyebrow}</Eyebrow>
          <h2 id="visit-heading" className="mt-3 text-[2rem] text-white sm:text-[2.5rem]">
            {v.heading}
          </h2>
          <p className="mt-4 text-lg text-white/80">{v.intro}</p>
          <h3 className="mt-10 font-sans text-sm font-bold tracking-[0.12em] text-accent uppercase">Tour times</h3>
          <ul className="mt-3 divide-y divide-white/15 border-y border-white/15">
            {v.times.map((t) => (
              <li key={t} className="flex items-center gap-3 py-3 text-white">
                <Icon name="clock" className="h-5 w-5 shrink-0 text-accent" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="text-text">
          <EnquiryForm defaultType="visit" />
        </div>
      </div>
    </Section>
  );
}

/** Portal and payment links as large rows. */
export function Portals() {
  const p = contact.portals;
  const links = [school.portals.parentPortal, school.portals.payFees, school.portals.staffLogin];
  return (
    <Section tone="ivory" id="portals" labelledBy="portals-heading">
      <div className="grid gap-8 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <SectionHeader id="portals-heading" eyebrow={p.eyebrow} heading={p.heading} intro={p.intro} />
        <ul className="divide-y divide-border border-y border-border self-start">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-16 items-center justify-between gap-4 py-4 font-display text-[1.375rem] font-semibold text-brand"
              >
                <span className="underline-offset-4 group-hover:underline group-hover:decoration-accent">{l.label}</span>
                <Icon name="external" className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-brand" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
