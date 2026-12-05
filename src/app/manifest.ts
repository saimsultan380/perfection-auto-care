import type { MetadataRoute } from "next";
import { siteContent } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteContent.brand.name} (${siteContent.brand.shortName})`,
    short_name: siteContent.brand.shortName,
    description: siteContent.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "transparent",
    theme_color: "#04060d",
    icons: [
      {
        src: "/icon-48.png",
        sizes: "48x48",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  };
}
