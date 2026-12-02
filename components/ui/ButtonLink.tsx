import Link from "next/link";
import type { IconName, Link as LinkT } from "@/content/types";
import { Icon } from "./Icon";

export type ButtonVariant = "accent" | "brand" | "outline" | "outline-light";

const variants: Record<ButtonVariant, string> = {
  accent: "bg-accent text-brand-deep hover:bg-accent-hover",
  brand: "bg-brand text-white hover:bg-brand-deep",
  outline: "border-2 border-brand text-brand hover:bg-brand hover:text-white",
  "outline-light": "border-2 border-white/70 text-white hover:border-white hover:bg-white hover:text-brand-deep",
};

export const buttonClass = (variant: ButtonVariant = "accent", extra = "") =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-btn px-5 py-2.5 text-[0.9375rem] font-bold leading-tight transition-colors duration-150 ${variants[variant]} ${extra}`;

type Props = {
  link: LinkT;
  variant?: ButtonVariant;
  icon?: IconName;
  className?: string;
};

export function ButtonLink({ link, variant = "accent", icon, className = "" }: Props) {
  const content = (
    <>
      {icon && <Icon name={icon} className="h-5 w-5" />}
      {link.label}
    </>
  );
  const cls = buttonClass(variant, className);
  if (link.external || /^(https?:|tel:|mailto:)/.test(link.href)) {
    const isWeb = /^https?:/.test(link.href);
    return (
      <a href={link.href} className={cls} {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <Link href={link.href} className={cls}>
      {content}
    </Link>
  );
}
