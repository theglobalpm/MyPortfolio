import type { MetadataRoute } from "next";
import { getArticles, getCaseStudies, site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || site.siteUrl).replace(/\/$/, "");
  const now = new Date();
  const pages = ["", "/case-studies", "/product-thinking", "/experience", "/research", "/contact"].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const cases = getCaseStudies().map((c) => ({
    url: `${base}/case-studies/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));
  const articles = getArticles().map((a) => ({
    url: `${base}/research/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...pages, ...cases, ...articles];
}
