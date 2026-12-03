import type { MetadataRoute } from "next";
import { isPreviewEnvironment, SITE_ORIGIN } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewEnvironment) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    host: SITE_ORIGIN,
  };
}
