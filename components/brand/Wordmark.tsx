// Direct import (not "@/content"): this component reaches the browser via MobileNav, and the
// index would pull every page's copy into the client bundle.
import { school } from "@/content/school";
import { Crest } from "./Crest";

type Props = {
  tone?: "light" | "dark";
  className?: string;
  /** Screen-reader-only text after the name, e.g. ", home" when the wordmark is a home link. */
  srSuffix?: string;
};

/**
 * Crest + two-line wordmark ("Adom Ridge" / "ACADEMY").
 * The space between the two lines keeps the accessible name "Adom Ridge Academy", matching
 * the visible text (WCAG 2.5.3), so don't add an aria-label to links that wrap this.
 */
export function Wordmark({ tone = "light", className = "", srSuffix }: Props) {
  const dark = tone === "dark";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Crest tone={tone} className="h-[46px] w-[41px] shrink-0" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.4rem] font-bold tracking-[-0.01em] ${dark ? "text-white" : "text-brand"}`}
        >
          {school.wordmarkMain}
        </span>{" "}
        <span
          className={`mt-1 text-[0.6875rem] font-bold uppercase tracking-[0.32em] ${dark ? "text-accent" : "text-muted"}`}
        >
          {school.wordmarkSub}
        </span>
      </span>
      {srSuffix && <span className="sr-only">{srSuffix}</span>}
    </span>
  );
}
