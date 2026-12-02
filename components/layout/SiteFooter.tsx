import Link from "next/link";
import { cacheLife } from "next/cache";
import { nav, school } from "@/content";
import { Wordmark } from "@/components/brand/Wordmark";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Layout";

/**
 * Cache Components: a plain `new Date()` would make every page dynamic. Cached with the
 * "max" profile (revalidates at most every 30 days), which is plenty for a copyright year.
 */
async function copyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const footLink =
  "inline-flex min-h-11 items-center text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline";

export async function SiteFooter() {
  const year = await copyrightYear();
  return (
    <footer className="bg-brand-deep text-[0.9375rem] text-white/80 print:hidden">
      <Container className="grid gap-12 border-t border-white/10 py-16 lg:grid-cols-[1.3fr_2fr_1.3fr] lg:gap-16">
        {/* Blurb */}
        <div>
          <Link href="/" className="inline-block rounded-btn">
            <Wordmark tone="dark" srSuffix=", home" />
          </Link>
          <p className="mt-5 max-w-sm">{school.tagline}</p>
          <p className="mt-4 font-display text-xl font-semibold text-accent">{school.motto}</p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {nav.footerColumns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="font-sans text-sm font-bold tracking-[0.14em] text-white uppercase">{col.heading}</h2>
              <ul className="mt-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className={footLink}>
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className={footLink}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Contact */}
        <div>
          <h2 className="font-sans text-sm font-bold tracking-[0.14em] text-white uppercase">Visit and contact</h2>
          <address className="mt-4 space-y-3 not-italic">
            <p className="flex gap-3">
              <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span>
                {school.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <span className="mt-1 block text-white">
                  Ghana Post GPS: <span className="font-bold tracking-wide">{school.ghanaPostGps}</span>
                </span>
              </span>
            </p>
            {school.phones.map((p) => (
              <p key={p.tel} className="flex items-center gap-3">
                <Icon name="phone" className="h-5 w-5 shrink-0 text-accent" />
                <a href={`tel:${p.tel}`} className={footLink}>
                  <span className="sr-only">{p.label}: </span>
                  {p.display}
                </a>
              </p>
            ))}
            <p className="flex items-center gap-3">
              <Icon name="mail" className="h-5 w-5 shrink-0 text-accent" />
              <a href={`mailto:${school.email}`} className={`${footLink} break-all`}>
                {school.email}
              </a>
            </p>
            <p className="flex gap-3">
              <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span>
                {school.officeHours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days}: {h.hours}
                  </span>
                ))}
              </span>
            </p>
          </address>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {school.name}.{school.sampleNotice && <> {school.sampleNotice}</>}
          </p>
          <Link href="/credits" className="inline-flex min-h-11 items-center text-white/80 underline underline-offset-4 hover:text-white">
            Image credits
          </Link>
        </Container>
      </div>
    </footer>
  );
}
