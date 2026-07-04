import type { Metadata } from "next";
import type { PageSEO, Service, Location, HirePage } from "./types";

const SITE_NAME = "SEO Expert Pro";
const SITE_URL = "https://seoexpertpro.com"; // placeholder

export function generatePageMetadata(seo: PageSEO): Metadata {
  return {
    title: `${seo.title} | ${SITE_NAME}`,
    description: seo.description,
    keywords: seo.keywords,
    ...(seo.canonical && { alternates: { canonical: seo.canonical } }),
    openGraph: {
      title: seo.title,
      description: seo.description,
      siteName: SITE_NAME,
      type: "website",
      ...(seo.ogImage && { images: [seo.ogImage] }),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}

export function generateServiceMetadata(service: Service): Metadata {
  return generatePageMetadata({
    title: service.title,
    description: service.description,
    keywords: service.csvGroups,
    canonical: `${SITE_URL}/seo-services/${service.slug}`,
  });
}

export function generateLocationMetadata(location: Location): Metadata {
  return generatePageMetadata({
    title: `SEO Services in ${location.name}`,
    description: location.description,
    keywords: [
      `seo ${location.name.toLowerCase()}`,
      `seo expert ${location.name.toLowerCase()}`,
      `seo services ${location.name.toLowerCase()}`,
    ],
    canonical: `${SITE_URL}/locations/${location.slug}`,
  });
}

export function generateHireMetadata(hirePage: HirePage): Metadata {
  return generatePageMetadata({
    title: hirePage.title,
    description: hirePage.description,
    keywords: hirePage.csvGroups,
    canonical: `${SITE_URL}/hire/${hirePage.slug}`,
  });
}
