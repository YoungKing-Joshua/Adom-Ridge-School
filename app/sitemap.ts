import type { MetadataRoute } from "next";
import { news } from "@/content";
import { siteUrl } from "@/lib/seo";

/** /sitemap.xml: every public page plus each news post. Enquiry result pages are excluded. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/admissions", priority: 0.9, changeFrequency: "monthly" },
    { path: "/academics", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "yearly" },
    { path: "/school-life", priority: 0.7, changeFrequency: "monthly" },
    { path: "/news", priority: 0.7, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "/prospectus", priority: 0.5, changeFrequency: "yearly" },
    { path: "/credits", priority: 0.1, changeFrequency: "yearly" },
  ];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p.path}`, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...news.map((post) => ({
      url: `${siteUrl}/news/${post.slug}`,
      lastModified: new Date(`${post.date}T00:00:00Z`),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
