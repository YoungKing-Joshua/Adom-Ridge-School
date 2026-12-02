import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { admissions, fees, school, seo, stages, termCalendar } from "@/content";
import { formatCedis } from "@/lib/format";
import { Wordmark } from "@/components/brand/Wordmark";
import { FeeTable } from "@/components/sections/FeeTable";
import { TermDatesTable } from "@/components/sections/TermDatesTable";
import { PrintButton } from "@/components/ui/PrintButton";

export const metadata: Metadata = pageMetadata({ ...seo.prospectus, path: "/prospectus" });

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 break-inside-avoid border-t-2 border-brand pt-6 print:mt-6">
      <h2 className="text-[1.625rem]">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/**
 * A printable prospectus generated from content/, so it always matches the website.
 * Visitors print it or save it as a PDF from the browser's print dialog.
 */
export default function ProspectusPage() {
  return (
    <div className="bg-ivory py-10 sm:py-14 print:bg-white print:py-0">
      <div className="mx-auto max-w-[860px] px-5 sm:px-8 print:max-w-none print:px-0">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <Link href="/admissions#prospectus" className="inline-flex min-h-11 items-center font-bold text-brand underline underline-offset-4">
            ← Back to Admissions
          </Link>
          <PrintButton />
        </div>

        <article className="rounded-card bg-white p-6 shadow-panel sm:p-12 print:rounded-none print:p-0 print:shadow-none">
          <header className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Wordmark />
              <p className="mt-4 font-display text-xl font-semibold text-terracotta-ink">{school.motto}</p>
            </div>
            <div className="text-[0.9375rem] text-muted sm:text-right">
              <p className="font-bold text-text">Prospectus {termCalendar.academicYear}</p>
              <p>
                {school.town}, {school.region}
              </p>
              <p>Ghana Post GPS {school.ghanaPostGps}</p>
            </div>
          </header>

          <h1 className="mt-8 text-[2.25rem] leading-tight">Welcome to {school.name}</h1>
          <p className="mt-3 text-lg text-muted">{school.tagline}</p>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-btn bg-border sm:grid-cols-4 print:grid-cols-4">
            {admissions.intro.facts.map((f) => (
              <div key={f.label} className="bg-ivory p-4">
                <dt className="text-xs font-bold tracking-[0.12em] text-terracotta-ink uppercase">{f.label}</dt>
                <dd className="mt-1 font-display text-lg font-semibold text-brand">{f.value}</dd>
              </div>
            ))}
          </dl>

          <Block title="Our classes">
            <div className="space-y-6">
              {stages.map((s) => (
                <div key={s.id} className="break-inside-avoid">
                  <h3 className="text-xl">
                    {s.name} <span className="font-sans text-base font-normal text-muted">· {s.ages}</span>
                  </h3>
                  <p className="mt-1 text-[0.9375rem]">
                    <span className="font-bold">Classes:</span> {s.classes.join(", ")}
                  </p>
                  <p className="mt-1 text-[0.9375rem]">
                    <span className="font-bold">Subjects:</span> {s.subjects.join(", ")}
                  </p>
                  <p className="mt-1 text-[0.9375rem] text-muted">{s.summary}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block title={`Fees for ${fees.academicYear}`}>
            <FeeTable compact />
            <p className="mt-4 text-[0.9375rem]">
              <span className="font-bold">One-off costs: </span>
              {fees.oneOff.map((f) => `${f.item} ${formatCedis(f.amount)}`).join(" · ")}
            </p>
            <p className="mt-2 text-[0.9375rem]">
              <span className="font-bold">Not included: </span>
              {fees.notIncluded.join(" · ")}
            </p>
            <p className="mt-2 text-[0.9375rem]">
              <span className="font-bold">How to pay: </span>
              {fees.paymentOptions.map((p) => p.method).join(", ")}
            </p>
            {fees.sample && <p className="mt-2 text-sm text-muted">{admissions.fees.note}</p>}
          </Block>

          <Block title="Term dates">
            <TermDatesTable />
          </Block>

          <Block title="How to apply">
            <ol className="space-y-3">
              {admissions.steps.items.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2rem_1fr] gap-3 break-inside-avoid">
                  <span className="font-display text-xl font-semibold text-brand">{i + 1}</span>
                  <span>
                    <span className="font-bold">{s.title}.</span> {s.text} <span className="text-muted">{s.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Block>

          <Block title="Contact us">
            <div className="grid gap-6 text-[0.9375rem] sm:grid-cols-2 print:grid-cols-2">
              <div>
                {school.address.map((l) => (
                  <p key={l}>{l}</p>
                ))}
                <p className="mt-2">Ghana Post GPS: {school.ghanaPostGps}</p>
              </div>
              <div>
                {school.phones.map((p) => (
                  <p key={p.tel}>
                    {p.label}: {p.display}
                  </p>
                ))}
                <p>WhatsApp: {school.whatsapp.display}</p>
                <p>{school.email}</p>
                {school.officeHours.map((h) => (
                  <p key={h.days} className="text-muted">
                    {h.days}: {h.hours}
                  </p>
                ))}
              </div>
            </div>
          </Block>

          {school.sampleNotice && <p className="mt-10 border-t border-border pt-4 text-sm text-muted">{school.sampleNotice}</p>}
        </article>
      </div>
    </div>
  );
}
