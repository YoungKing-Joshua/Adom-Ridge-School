import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { school, seo } from "@/content";
import { jsonLd, siteUrl } from "@/lib/seo";
import { UtilityBar } from "@/components/layout/UtilityBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

// Weight axis only: the optical-size axis made the font file ~2x larger, which slowed the
// hero image on mobile connections (Lighthouse LCP). Headings still use 600–700 weights.
// Not preloaded: on slow mobile connections a preloaded heading font competes with the hero
// photo (the LCP element). `swap` + next/font's metric-matched fallback keeps layout shift at ~0.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.home.title, template: `%s | ${school.name}` },
  description: seo.home.description,
  applicationName: school.name,
  openGraph: { siteName: school.name, locale: "en_GH", type: "website" },
};

/** Structured data so search engines understand this is a school, and where it is. */
const schoolJsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: school.name,
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  slogan: school.motto,
  foundingDate: String(school.founded),
  telephone: school.phones[0].tel,
  email: school.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: school.address[0],
    addressLocality: school.town,
    addressRegion: school.region,
    addressCountry: "GH",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GH" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <UtilityBar />
        <SiteHeader />
        {/* tabIndex -1: the skip link moves focus here (not just the scroll position) for all screen readers */}
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">

          {children}
        </main>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schoolJsonLd)} />
      </body>
    </html>
  );
}
