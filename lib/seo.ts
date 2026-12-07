import type { Metadata } from "next";
import { absoluteUrl, company } from "./company";

export const organizationId = absoluteUrl("/#organization");

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: path === "/" ? title : `${title} | CYBERTUSK`,
      description,
      url: absoluteUrl(path),
      type: "website",
      siteName: company.name,
      locale: "en_AE",
      images: [{ url: absoluteUrl("/brand/cybertusk-logo.png"), width: 1254, height: 1254, alt: "CYBERTUSK IT Consultants logo" }],
    },
    twitter: {
      card: "summary",
      title: path === "/" ? title : `${title} | CYBERTUSK`,
      description,
      images: [absoluteUrl("/brand/cybertusk-logo.png")],
    },
  };
}

export const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: company.name,
  alternateName: "CYBERTUSK",
  url: absoluteUrl("/"),
  description: company.description,
  foundingDate: company.founded,
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/brand/cybertusk-logo.png"),
    width: 1254,
    height: 1254,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    addressCountry: "AE",
  },
  ...(company.contactEmail ? { email: company.contactEmail } : {}),
};

