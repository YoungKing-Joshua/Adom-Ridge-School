import Link from "next/link";
import type { Link as LinkT } from "@/content/types";
import { Icon } from "./Icon";

/** "Read more"-style link with an arrow. Underlined for clarity; arrow nudges on hover. */
export function TextLink({ link, tone = "light", className = "" }: { link: LinkT; tone?: "light" | "dark"; className?: string }) {
  return (
    <Link
      href={link.href}
      className={`group inline-flex min-h-11 items-center gap-2 font-bold underline decoration-2 underline-offset-[6px] transition-colors ${
        tone === "dark"
          ? "text-white decoration-accent hover:text-accent"
          : "text-brand decoration-accent hover:decoration-brand"
      } ${className}`}
    >
      {link.label}
      <Icon name="arrow-right" className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
