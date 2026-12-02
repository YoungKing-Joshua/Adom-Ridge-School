"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Link as LinkT } from "@/content/types";

export function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop navigation. Marks the current section with aria-current. */
export function NavLinks({ links }: { links: LinkT[] }) {
  const pathname = usePathname();
  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {links.map((l) => {
        const current = isCurrent(pathname, l.href);
        return (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={current ? "page" : undefined}
              className={`relative inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium transition-colors hover:text-brand ${
                current ? "text-brand" : "text-text"
              } after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-left after:bg-accent after:transition-transform ${
                current ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
              }`}
            >
              {l.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
