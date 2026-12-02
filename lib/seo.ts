import type { Metadata } from "next";
import { school } from "@/content";

/** Public base URL: SITE_URL at build time wins, then content/school.ts. No trailing slash. */
export const siteUrl = (process.env.SITE_URL || school.siteUrl).replace(/\/$/, "");

type PageMeta = {
  title: string;
  description: string;
  /** Route path, e.g. "/admissions". Used for the canonical URL and og:url. */
  path: string;
  /** true for the home page: the title is used as-is, without " | School name". */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
  /** Share image path. Defaults to the generated card at /opengraph-image. */
  image?: { url: string; width: number; height: number; alt: string };
};

/** The generated share card (app/opengraph-image.tsx). */
const defaultImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${school.name}: ${school.motto}` };

/**
 * Complete metadata for one page. Page metadata replaces the layout's openGraph
 * object rather than merging it, so every page gets the full set here, including the
 * share image (otherwise only the home page would carry one).
 */
export function pageMetadata({ title, description, path, absoluteTitle, type = "website", publishedTime, noIndex, image = defaultImage }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${school.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: school.name,
      locale: "en_GH",
      type,
      images: [image],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** JSON-LD helper: serialise safely for a <script> tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
