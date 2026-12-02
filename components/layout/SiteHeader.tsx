import Link from "next/link";
import { nav, school } from "@/content";
import { Wordmark } from "@/components/brand/Wordmark";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Layout";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  const { portals } = school;
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white print:hidden">
      <Container className="flex h-[76px] items-center justify-between gap-6">
        <Link href="/" className="shrink-0 rounded-btn">
          <Wordmark srSuffix=", home" />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4">
          <NavLinks links={nav.main} />
          {/* Wrapper controls visibility: ButtonLink's own inline-flex would override `hidden` */}
          <div className="hidden sm:block">
            <ButtonLink link={nav.apply} />
          </div>
          <MobileNav
            links={nav.main}
            apply={nav.apply}
            portals={[portals.parentPortal, portals.staffLogin, portals.payFees]}
            phone={school.phones[0]}
            whatsapp={school.whatsapp}
          />
        </nav>
      </Container>
    </header>
  );
}
