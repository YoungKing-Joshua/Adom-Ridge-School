"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Link as LinkT } from "@/content/types";
import { Wordmark } from "@/components/brand/Wordmark";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/ButtonLink";
import { isCurrent } from "./NavLinks";

type Props = {
  links: LinkT[];
  apply: LinkT;
  portals: LinkT[];
  phone: { display: string; tel: string };
  whatsapp: { display: string; e164: string };
};

/**
 * Accessible mobile menu: disclosure button with aria-expanded, full-screen panel,
 * Esc closes, focus moves into the panel and back to the toggle, Tab is kept inside,
 * page scroll locked while open.
 */
export function MobileNav({ links, apply, portals, phone, whatsapp }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  // Close if the viewport grows to desktop while open.
  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="-mr-2 inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-btn px-2 font-bold text-brand lg:hidden"
      >
        <Icon name="menu" className="h-6 w-6" />
        <span className="text-[0.9375rem]">Menu</span>
      </button>

      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
        className="fixed inset-0 z-50 overflow-y-auto bg-white lg:hidden"
      >
        <div className="flex h-[76px] items-center justify-between border-b border-border px-5 sm:px-8">
          <Link href="/" onClick={() => setOpen(false)} className="rounded-btn">
            <Wordmark srSuffix=", home" />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            className="-mr-2 inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-btn px-2 font-bold text-brand"
          >
            <Icon name="close" className="h-6 w-6" />
            <span className="text-[0.9375rem]">Close</span>
          </button>
        </div>

        <nav aria-label="Mobile" className="px-5 pt-4 pb-10 sm:px-8">
          <ul className="divide-y divide-border">
            {links.map((l) => {
              const current = isCurrent(pathname, l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "page" : undefined}
                    className={`flex min-h-14 items-center justify-between font-display text-[1.5rem] font-semibold ${
                      current ? "text-terracotta-ink" : "text-brand"
                    }`}
                  >
                    {l.label}
                    <Icon name="arrow-right" className="h-5 w-5 text-muted" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link href={apply.href} onClick={() => setOpen(false)} className={buttonClass("accent", "mt-8 w-full text-base")}>
            {apply.label}
          </Link>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <a href={`tel:${phone.tel}`} className={buttonClass("outline", "w-full")}>
              <Icon name="phone" className="h-5 w-5" /> Call
            </a>
            <a
              href={`https://wa.me/${whatsapp.e164}`}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("outline", "w-full")}
            >
              <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 border-t border-border pt-4 text-[0.9375rem]">
            {portals.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 font-medium text-muted underline underline-offset-4"
                >
                  {p.label}
                  <Icon name="external" className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
