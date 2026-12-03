import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: canonicalUrl("/"),
      lastModified: new Date("2026-12-03T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
