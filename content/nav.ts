import type { Nav } from "./types";
import { school } from "./school";

export const nav: Nav = {
  main: [
    { label: "About", href: "/about" },
    { label: "Academics", href: "/academics" },
    { label: "Admissions", href: "/admissions" },
    { label: "School life", href: "/school-life" },
    { label: "News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
  apply: { label: "Apply online", href: "/admissions#apply" },
  footerColumns: [
    {
      heading: "School",
      links: [
        { label: "About us", href: "/about" },
        { label: "Academics", href: "/academics" },
        { label: "School life", href: "/school-life" },
        { label: "News and events", href: "/news" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      heading: "Families",
      links: [
        { label: "How to apply", href: "/admissions#steps" },
        { label: "Fees and payments", href: "/admissions#fees" },
        { label: "Term dates", href: "/news#term-dates" },
        school.portals.parentPortal,
        school.portals.payFees,
      ],
    },
    {
      heading: "Follow",
      links: school.socials.map((s) => ({ label: s.network, href: s.href, external: true })),
    },
  ],
};
