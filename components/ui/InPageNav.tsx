type Props = { links: { label: string; href: string }[]; label?: string };

/** Sticky "on this page" bar for long pages. Scrolls sideways on phones. */
export function InPageNav({ links, label = "On this page" }: Props) {
  return (
    <nav aria-label={label} className="sticky top-[76px] z-30 border-b border-border bg-white print:hidden">
      <div className="mx-auto flex max-w-site items-center gap-6 overflow-x-auto px-5 sm:px-8">
        <span className="hidden shrink-0 text-sm font-bold tracking-[0.12em] text-muted uppercase md:block">{label}</span>
        <ul className="flex shrink-0 gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="inline-flex min-h-[52px] items-center px-3 text-[0.9375rem] font-medium whitespace-nowrap text-brand underline-offset-[6px] hover:underline hover:decoration-accent hover:decoration-2"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
