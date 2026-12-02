type Props = {
  className?: string;
  /** "dark" adds an accent outline so the crest stays visible on brand-green backgrounds. */
  tone?: "light" | "dark";
  /** Pass a label when the crest stands alone; omit it when a visible wordmark sits beside it. */
  label?: string;
};

/** School crest from docs/DESIGN.md, coloured entirely by theme tokens. */
export function Crest({ className, tone = "light", label }: Props) {
  return (
    <svg
      viewBox="0 0 48 54"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path
        d="M3 52V22A21 21 0 0 1 45 22V52Z"
        fill="var(--color-brand)"
        stroke={tone === "dark" ? "var(--color-accent)" : "none"}
        strokeWidth={tone === "dark" ? 1.6 : 0}
      />
      <circle cx="24" cy="30" r="9" fill="var(--color-accent)" />
      <path
        d="M24 8V13M11 14L14.5 17.5M37 14L33.5 17.5"
        stroke="var(--color-accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M3 52V41Q13 31 24 40T45 39V52Z" fill="var(--color-ivory)" />
      <path d="M3 52V47Q14 40 24 46T45 45V52Z" fill="var(--color-terracotta)" />
    </svg>
  );
}
