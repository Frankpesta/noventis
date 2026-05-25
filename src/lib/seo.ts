import type { Metadata } from "next";

import {
  CONTACT_EMAIL,
  LOGOS,
  OFFICES,
  SITE,
  SOCIAL_LINKS,
} from "@/lib/constants";

/** Canonical production URL — set NEXT_PUBLIC_SITE_URL in deployment */
export function getSiteUrl() {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl) return envUrl.replace(/\/$/, "");

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;

  return "https://noventisholdingsltd.com";
}

export const SITE_URL = getSiteUrl();

export const SEO_KEYWORDS = [
  "Noventis Holdings",
  "community development",
  "infrastructure acceleration",
  "global development company",
  "USA Africa development",
  "technology education healthcare agriculture",
  "workforce development",
  "public-private partnerships",
  "sustainable economic development",
  "Dover Delaware",
  "Abuja Nigeria",
] as const;

const DEFAULT_OG_IMAGE = "/opengraph-image";

export type PageSeoInput = {
  title: string;
  description: string;
  path: `/${string}` | "/";
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
};

export function absoluteUrl(path: PageSeoInput["path"] = "/") {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
}: PageSeoInput): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    keywords: [...new Set([...SEO_KEYWORDS, ...keywords])],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE.name,
      title: `${title} | ${SITE.name}`,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE.name} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.name}`,
      description,
      images: [ogImage],
      creator: "@noventisholdings",
      site: "@noventisholdings",
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE.name} | Community Development & Infrastructure Acceleration`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.legalName, url: SITE_URL }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  category: "Business",
  keywords: [...SEO_KEYWORDS],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@noventisholdings",
    creator: "@noventisholdings",
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: LOGOS.light, type: "image/png" }],
    apple: [{ url: LOGOS.light, type: "image/png" }],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export function getOrganizationId() {
  return `${SITE_URL}/#organization`;
}

export function getWebSiteId() {
  return `${SITE_URL}/#website`;
}

export function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": getOrganizationId(),
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE_URL,
    logo: absoluteUrl(LOGOS.light),
    image: absoluteUrl(LOGOS.light),
    description: SITE.description,
    email: CONTACT_EMAIL,
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Nigeria" },
    ],
    knowsAbout: [
      "Community Development",
      "Infrastructure Development",
      "Technology",
      "Education",
      "Healthcare",
      "Agriculture",
      "Workforce Development",
      "Public-Private Partnerships",
    ],
    sameAs: SOCIAL_LINKS.map((link) => link.href),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: CONTACT_EMAIL,
      availableLanguage: ["English"],
      areaServed: ["US", "NG"],
    },
  };
}

export function buildWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": getWebSiteId(),
    url: SITE_URL,
    name: SITE.name,
    description: SITE.description,
    inLanguage: "en-US",
    publisher: { "@id": getOrganizationId() },
  };
}

export function buildWebPageSchema({
  path,
  title,
  description,
}: {
  path: PageSeoInput["path"];
  title: string;
  description: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": getWebSiteId() },
    about: { "@id": getOrganizationId() },
    inLanguage: "en-US",
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: PageSeoInput["path"] }[],
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildLocalBusinessSchemas() {
  return OFFICES.map((office) => ({
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#office-${office.id}`,
    name: `${SITE.name} — ${office.label}`,
    description: `${SITE.name} office in ${office.city}`,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    parentOrganization: { "@id": getOrganizationId() },
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address.split("\n")[0],
      addressLocality: office.city,
      addressCountry: office.id === "us" ? "US" : "NG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: office.lat,
      longitude: office.lng,
    },
    areaServed: office.label,
  }));
}

export function buildServicesItemListSchema() {
  return {
    "@type": "ItemList",
    name: "Noventis Holdings Core Sectors",
    description: "Community development and infrastructure acceleration across four sectors.",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Technology",
        url: absoluteUrl("/services#technology"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Education",
        url: absoluteUrl("/services#education"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Healthcare",
        url: absoluteUrl("/services#healthcare"),
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Agriculture",
        url: absoluteUrl("/services#agriculture"),
      },
    ],
  };
}

export function buildJsonLdGraph(...nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
