import { school } from "@/content";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Layout";

const linkCls =
  "inline-flex min-h-11 items-center gap-1.5 px-1 text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline";

export function UtilityBar() {
  const { portals, whatsapp } = school;
  return (
    // A labelled region, so its text sits inside a landmark for screen-reader users.
    <section aria-label="Admissions status, portals and WhatsApp" className="bg-brand text-sm text-white print:hidden">
      <Container className="flex min-h-11 items-center justify-between gap-4">
        <p className="flex items-center gap-2 font-medium">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-accent" />
          {school.admissionsStatus}
        </p>
        <nav aria-label="Portals and contact" className="flex items-center gap-x-4">
          <ul className="hidden items-center gap-x-4 md:flex">
            {[portals.parentPortal, portals.staffLogin, portals.payFees].map((l) => (
              <li key={l.label}>
                <a href={l.href} className={linkCls} target="_blank" rel="noopener noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          {/* Phones: WhatsApp lives in the mobile menu, keeping this bar to one line */}
          <div className="hidden sm:block md:border-l md:border-white/20 md:pl-4">
            <a
              href={`https://wa.me/${whatsapp.e164}`}
              className={`${linkCls} font-bold text-white`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" className="h-[18px] w-[18px] text-accent" />
              <span>
                <span className="sr-only">WhatsApp </span>
                {whatsapp.display}
              </span>
            </a>
          </div>
        </nav>
      </Container>
    </section>
  );
}
