import Link from "next/link";
import type { PageIntro } from "@/content/types";
import { Container, Eyebrow } from "./Layout";
import { SmartImage } from "./SmartImage";

type Props = {
  intro: PageIntro;
  /** "split": text beside a photo on white. "band": brand-green band, no photo. */
  variant?: "split" | "band";
  /** Breadcrumb label for this page. */
  crumb: string;
  /** Extra content under the intro text (facts, buttons). */
  children?: React.ReactNode;
};

/** Inner-page header. Two variants so inner pages don't all open the same way. */
export function PageHeader({ intro, variant = intro.imageSlot ? "split" : "band", crumb, children }: Props) {
  const dark = variant === "band";
  const crumbs = (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/" className={`underline-offset-4 hover:underline ${dark ? "text-white/75 hover:text-white" : "text-muted hover:text-brand"}`}>
            Home
          </Link>
        </li>
        <li aria-hidden="true" className={dark ? "text-white/40" : "text-border"}>/</li>
        <li aria-current="page" className={`font-medium ${dark ? "text-white" : "text-text"}`}>
          {crumb}
        </li>
      </ol>
    </nav>
  );

  if (dark) {
    return (
      <section aria-labelledby="page-heading" className="bg-brand pt-10 pb-14 text-white sm:pt-12 lg:pb-20">
        <Container>
          {crumbs}
          <div className="max-w-3xl">
            <Eyebrow tone="dark">{intro.eyebrow}</Eyebrow>
            <h1 id="page-heading" className="mt-3 text-[2.375rem] leading-[1.06] text-white sm:text-[3.25rem]">
              {intro.heading}
            </h1>
            <p className="mt-5 text-lg text-white/80 sm:text-xl">{intro.text}</p>
          </div>
          {children && <div className="mt-10">{children}</div>}
        </Container>
      </section>
    );
  }

  return (
    <section aria-labelledby="page-heading" className="bg-white pt-10 pb-14 sm:pt-12 lg:pb-20">
      <Container>
        {crumbs}
        <div className="grid items-center gap-10 lg:grid-cols-[6fr_5fr] lg:gap-16">
          <div>
            <Eyebrow>{intro.eyebrow}</Eyebrow>
            <h1 id="page-heading" className="mt-3 text-[2.375rem] leading-[1.06] sm:text-[3.25rem]">
              {intro.heading}
            </h1>
            <p className="mt-5 max-w-[56ch] text-lg text-muted sm:text-xl">{intro.text}</p>
            {children && <div className="mt-8">{children}</div>}
          </div>
          {intro.imageSlot && (
            <SmartImage slot={intro.imageSlot} sizes="(min-width: 1024px) 520px, 100vw" preload className="rounded-card" />
          )}
        </div>
      </Container>
    </section>
  );
}
