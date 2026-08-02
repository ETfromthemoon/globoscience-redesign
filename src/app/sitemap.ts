import type { MetadataRoute } from "next";
import { sitePages } from "../content/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://globoscience.com";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    ...sitePages.map(({ slug }) => ({ url: `${base}/${slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.7 },
  ];
}
