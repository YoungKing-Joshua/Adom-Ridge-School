import type { Link as LinkT } from "@/content/types";
import { TextLink } from "./TextLink";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 sm:px-8 ${className}`}>{children}</div>;
}

const tones = {
  white: "bg-white",
  ivory: "bg-ivory",
  brand: "bg-brand text-white",
  "brand-deep": "bg-brand-deep text-white",
} as const;

export type SectionTone = keyof typeof tones;

type SectionProps = {
  tone?: SectionTone;
  id?: string;
  labelledBy?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ tone = "white", id, labelledBy, className = "", children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`section-y ${tones[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return <p className={tone === "dark" ? "eyebrow text-accent" : "eyebrow"}>{children}</p>;
}

type HeaderProps = {
  id: string;
  eyebrow?: string;
  heading: string;
  intro?: string;
  link?: LinkT;
  tone?: "light" | "dark";
};

/** Eyebrow + h2 + optional intro, with an optional "see all" link aligned right on wide screens. */
export function SectionHeader({ id, eyebrow, heading, intro, link, tone = "light" }: HeaderProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <h2 id={id} className={`mt-3 text-[2rem] sm:text-[2.5rem] ${tone === "dark" ? "text-white" : ""}`}>
          {heading}
        </h2>
        {intro && <p className={`mt-4 text-lg ${tone === "dark" ? "text-white/80" : "text-muted"}`}>{intro}</p>}
      </div>
      {link && <TextLink link={link} tone={tone} className="shrink-0" />}
    </div>
  );
}
