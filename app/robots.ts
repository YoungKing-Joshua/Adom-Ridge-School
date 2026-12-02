import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** /robots.txt: crawl everything except the API and enquiry result pages. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/enquiry/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
