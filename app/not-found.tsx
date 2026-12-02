import type { Metadata } from "next";
import Link from "next/link";
import { nav } from "@/content";
import { Crest } from "@/components/brand/Crest";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Layout";

export const metadata: Metadata = { title: "Page not found", description: "This page could not be found. Try About, Academics, Admissions, School life, News or Contact.", robots: { index: false } };

/** Branded 404 with the most useful next steps for a parent. */
export default function NotFound() {
  return (
    <Section labelledBy="nf-heading">
      <div className="max-w-2xl">
        <Crest className="h-16 w-14" />
        <p className="eyebrow mt-6">Page not found</p>
        <h1 id="nf-heading" className="mt-3 text-[2.25rem] sm:text-[2.75rem]">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-4 text-lg text-muted">
          It may have moved, or the link may be mistyped. These pages are where most families are heading:
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
          {nav.main.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center font-bold text-brand underline decoration-accent decoration-2 underline-offset-4">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ButtonLink link={{ label: "Back to the home page", href: "/" }} variant="brand" />
        </div>
      </div>
    </Section>
  );
}
