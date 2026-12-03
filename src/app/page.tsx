import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { canonicalUrl, SITE_ORIGIN } from "@/lib/seo";
import { StudioShell } from "@/components/StudioShell";

export async function generateMetadata(): Promise<Metadata> {
  const canonical = canonicalUrl("/");

  return {
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: siteContent.seo.title,
      description: siteContent.seo.description,
      url: canonical,
      type: "website",
      locale: "en_PK",
      siteName: siteContent.brand.name,
      images: [
        {
          url: siteContent.hero.featuredImage.src,
          width: 767,
          height: 1024,
          alt: siteContent.hero.featuredImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: siteContent.seo.title,
      description: siteContent.seo.description,
      images: [siteContent.hero.featuredImage.src],
    },
  };
}

export default function HomePage() {
  const homeCanonical = canonicalUrl("/");
  const sameAs = siteContent.socials.map((s) => s.href);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: `${siteContent.brand.name} (${siteContent.brand.shortName})`,
        url: homeCanonical,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_ORIGIN}/icon-512.png`,
          width: 512,
          height: 512,
        },
        telephone: "+92-322-5056398",
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        name: siteContent.brand.name,
        url: homeCanonical,
        publisher: {
          "@id": `${SITE_ORIGIN}/#organization`,
        },
      },
      {
        "@type": "AutoRepair",
        "@id": `${SITE_ORIGIN}/#localbusiness`,
        name: `${siteContent.brand.name} (${siteContent.brand.shortName})`,
        url: homeCanonical,
        image: `${SITE_ORIGIN}${siteContent.hero.featuredImage.src}`,
        description: siteContent.seo.description,
        telephone: "+92-322-5056398",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Plot No 214, I-10/3 Main Service Road",
          addressLocality: "Islamabad",
          addressRegion: "ICT",
          addressCountry: "PK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteContent.brand.coordinates.latitude,
          longitude: siteContent.brand.coordinates.longitude,
        },
        openingHours: "Mo-Sa 10:00-20:00",
        sameAs,
        parentOrganization: {
          "@id": `${SITE_ORIGIN}/#organization`,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Automotive Protection & Detailing Services",
          itemListElement: siteContent.servicesSection.items.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.shortDesc,
            },
          })),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <StudioShell />
    </>
  );
}
