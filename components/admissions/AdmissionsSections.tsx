import { admissions, fees, school } from "@/content";
import { formatCedis } from "@/lib/format";
import { Crest } from "@/components/brand/Crest";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FeeTable } from "@/components/sections/FeeTable";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DataRows } from "@/components/ui/DataRows";
import { Icon } from "@/components/ui/Icon";
import { Eyebrow, Section, SectionHeader } from "@/components/ui/Layout";

/** Key facts strip for the Admissions header band. */
export function AdmissionsFacts() {
  return (
    <div>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card bg-white/15 lg:grid-cols-4">
        {admissions.intro.facts.map((f) => (
          <div key={f.label} className="bg-brand p-5 sm:p-6">
            <dt className="text-sm font-bold tracking-[0.12em] text-accent uppercase">{f.label}</dt>
            <dd className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">{f.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink link={{ label: "Start your application", href: "#apply" }} variant="accent" />
        <ButtonLink link={{ label: "Book a campus visit", href: "/contact#visit" }} variant="outline-light" />
      </div>
    </div>
  );
}

/** Five numbered columns with a gold top border; the last step in brand green (DESIGN.md). */
export function Steps() {
  const { steps } = admissions;
  const last = steps.items.length - 1;
  return (
    <Section id="steps" labelledBy="steps-heading">
      <SectionHeader id="steps-heading" eyebrow={steps.eyebrow} heading={steps.heading} intro={steps.intro} />
      <ol className="grid gap-4 lg:grid-cols-5 lg:gap-5">
        {steps.items.map((s, i) => {
          const final = i === last;
          return (
            <li
              key={s.title}
              className={`flex gap-5 rounded-b-card border-t-4 p-5 lg:flex-col lg:gap-0 lg:p-6 ${
                final ? "border-accent bg-brand text-white" : "border-accent bg-ivory"
              }`}
            >
              <span
                aria-hidden="true"
                className={`font-display text-[2.75rem] leading-none font-semibold lg:text-[3.5rem] ${final ? "text-accent" : "text-brand"}`}
              >
                {i + 1}
              </span>
              <div className="lg:mt-4">
                <h3 className={`text-[1.3125rem] ${final ? "text-white" : ""}`}>
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className={`mt-2 ${final ? "text-white/90" : "text-text"}`}>{s.text}</p>
                <p className={`mt-3 border-t pt-3 text-[0.9375rem] ${final ? "border-white/20 text-white/75" : "border-border text-muted"}`}>
                  {s.detail}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

/** Documents checklist beside the age guide. */
export function Documents() {
  const { documents } = admissions;
  return (
    <Section tone="ivory" id="documents" labelledBy="documents-heading">
      <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div>
          <Eyebrow>{documents.eyebrow}</Eyebrow>
          <h2 id="documents-heading" className="mt-3 text-[2rem] sm:text-[2.5rem]">
            {documents.heading}
          </h2>
          <p className="mt-4 text-lg text-muted">{documents.intro}</p>
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {documents.items.map((d) => (
              <li key={d.name} className="flex gap-3 border-t border-border py-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-medium">{d.name}</span>
                  {d.note && <span className="text-[0.9375rem] text-muted">{d.note}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="self-start rounded-card border border-border bg-white p-6 sm:p-8">
          <h3 className="text-[1.375rem]">Which class? A guide by age</h3>
          <DataRows
            className="mt-5"
            labelWidth="grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto]"
            rows={documents.ageGuide.map((a) => ({
              key: a.className,
              label: a.className,
              value: <span className="tabular-nums">{a.age} years</span>,
            }))}
          />
          <p className="mt-4 text-[0.9375rem] text-muted">{documents.ageNote}</p>
        </div>
      </div>
    </Section>
  );
}

/** Fee table, one-off costs, what is not included, and how to pay. */
export function Fees() {
  const copy = admissions.fees;
  return (
    <Section id="fees" labelledBy="fees-heading">
      <SectionHeader id="fees-heading" eyebrow={copy.eyebrow} heading={copy.heading} intro={copy.intro} />
      <FeeTable />
      {fees.sample && (
        <p className="mt-3 flex items-center gap-2 text-sm text-muted">
          <span className="rounded border border-border px-1.5 py-0.5 text-[0.6875rem] font-bold tracking-wider uppercase">Sample</span>
          {copy.note}
        </p>
      )}

      <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-12">
        <div>
          <h3 className="text-[1.375rem]">One-off costs</h3>
          <DataRows
            className="mt-4"
            labelWidth="grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto]"
            rows={fees.oneOff.map((f) => ({
              key: f.item,
              label: <span className="font-medium text-text">{f.item}</span>,
              value: <span className="font-bold whitespace-nowrap text-brand tabular-nums">{formatCedis(f.amount)}</span>,
            }))}
          />
        </div>
        <div>
          <h3 className="text-[1.375rem]">Not included in tuition</h3>
          <ul className="mt-4 divide-y divide-border border-y border-border">
            {fees.notIncluded.map((n) => (
              <li key={n} className="py-3.5">{n}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-card bg-ivory p-6 sm:p-7">
          <h3 className="text-[1.375rem]">How to pay</h3>
          <ul className="mt-4 space-y-4">
            {fees.paymentOptions.map((p) => (
              <li key={p.method}>
                <p className="font-bold text-brand">{p.method}</p>
                <p className="mt-0.5 text-[0.9375rem] text-muted">{p.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-border pt-4 text-[0.9375rem]">
            Questions about fees? Call the accounts office on{" "}
            <a href={`tel:${school.phones[0].tel}`} className="font-bold whitespace-nowrap text-brand underline underline-offset-2">
              {school.phones[0].display}
            </a>
            .
          </p>
        </div>
      </div>
    </Section>
  );
}

/** FAQ: native details/summary, so it works without JavaScript and with keyboards. */
export function Faq() {
  const { faq } = admissions;
  return (
    <Section tone="ivory" id="faq" labelledBy="faq-heading">
      <div className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div>
          <Eyebrow>{faq.eyebrow}</Eyebrow>
          <h2 id="faq-heading" className="mt-3 text-[2rem] sm:text-[2.5rem]">
            {faq.heading}
          </h2>
          <p className="mt-4 text-muted">
            Can&apos;t find your answer? WhatsApp us on{" "}
            <a href={`https://wa.me/${school.whatsapp.e164}`} className="font-bold whitespace-nowrap text-brand underline underline-offset-2" target="_blank" rel="noopener noreferrer">
              {school.whatsapp.display}
            </a>
            .
          </p>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faq.items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-[1.1875rem] font-semibold text-brand [&::-webkit-details-marker]:hidden">
                {item.q}
                <Icon name="plus" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-[65ch] pb-5 text-text">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Prospectus() {
  const { prospectus } = admissions;
  return (
    <section id="prospectus" aria-labelledby="prospectus-heading" className="bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="flex flex-col gap-6 rounded-card border border-border p-6 sm:flex-row sm:items-center sm:p-8">
          <Crest className="h-16 w-14 shrink-0" />
          <div className="flex-1">
            <Eyebrow>{prospectus.eyebrow}</Eyebrow>
            <h2 id="prospectus-heading" className="mt-2 text-[1.625rem]">
              {prospectus.heading}
            </h2>
            <p className="mt-2 max-w-[60ch] text-muted">{prospectus.text}</p>
          </div>
          <ButtonLink link={prospectus.link} variant="brand" icon="download" className="shrink-0" />
        </div>
      </div>
    </section>
  );
}

/** Brand-green enquiry band (DESIGN.md: brand-green for emphasis on enquiry). */
export function Apply() {
  const { apply } = admissions;
  return (
    <Section tone="brand" id="apply" labelledBy="apply-heading">
      <div className="grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-16">
        <div>
          <Eyebrow tone="dark">{apply.eyebrow}</Eyebrow>
          <h2 id="apply-heading" className="mt-3 text-[2rem] text-white sm:text-[2.5rem]">
            {apply.heading}
          </h2>
          <p className="mt-4 text-lg text-white/80">{apply.intro}</p>
          <h3 className="mt-10 font-sans text-sm font-bold tracking-[0.12em] text-accent uppercase">What happens next</h3>
          <ol className="mt-4 space-y-4">
            {apply.nextSteps.map((s, i) => (
              <li key={s} className="flex gap-3 text-white/90">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/30 text-sm font-bold text-accent">
                  {i + 1}
                </span>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-10 border-t border-white/15 pt-6 text-white/80">
            Prefer to talk?{" "}
            <a href={`tel:${school.phones[1]?.tel ?? school.phones[0].tel}`} className="font-bold whitespace-nowrap text-white underline decoration-accent underline-offset-4">
              Call {school.phones[1]?.display ?? school.phones[0].display}
            </a>
          </p>
        </div>
        <div className="text-text">
          <EnquiryForm defaultType="admission" nextSteps={apply.nextSteps} />
        </div>
      </div>
    </Section>
  );
}
