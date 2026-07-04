/**
 * Schema.org JSON-LD Markup Generators
 *
 * Reusable functions that produce structured data objects for
 * various page types. Each returns a plain object that can be
 * serialized and inserted via a <script type="application/ld+json"> tag.
 *
 * All generators follow Google's structured data guidelines.
 */

const SITE_URL = "https://seoexpertpro.com";
const SITE_NAME = "SEO Expert Pro";

// ── Organization (global, used in root layout) ──

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    description:
      "Professional SEO services trusted by businesses worldwide. Expert strategies that deliver measurable results across 24+ locations.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-888-555-0123",
      contactType: "customer service",
      email: "hello@seoexpertpro.com",
      availableLanguage: ["English"],
    },
    sameAs: [
      "https://twitter.com/seoexpertpro",
      "https://linkedin.com/company/seoexpertpro",
      "https://facebook.com/seoexpertpro",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
    },
  };
}

// ── WebSite (global, used in root layout) ──

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/blog?tag={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

// ── BreadcrumbList ──

export function generateBreadcrumbSchema(
  items: { name: string; url?: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: `${SITE_URL}${item.url}` } : {}),
    })),
  };
}

// ── Service ──

export function generateServiceSchema({
  name,
  description,
  url,
  areaServed,
}: {
  name: string;
  description: string;
  url: string;
  areaServed?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${url}`,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(areaServed
      ? {
          areaServed: {
            "@type": "Place",
            name: areaServed,
          },
        }
      : {}),
    serviceType: "Search Engine Optimization",
  };
}

// ── LocalBusiness (for location pages) ──

export function generateLocalBusinessSchema({
  name,
  description,
  url,
  area,
  country,
  coordinates,
}: {
  name: string;
  description: string;
  url: string;
  area: string;
  country: string;
  coordinates?: { lat: number; lng: number };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${SITE_NAME} — ${name}`,
    description,
    url: `${SITE_URL}${url}`,
    telephone: "+1-888-555-0123",
    email: "hello@seoexpertpro.com",
    address: {
      "@type": "PostalAddress",
      addressRegion: area,
      addressCountry: country,
    },
    ...(coordinates
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: coordinates.lat,
            longitude: coordinates.lng,
          },
        }
      : {}),
    parentOrganization: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

// ── FAQPage ──

export function generateFaqSchema(
  items: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

// ── Article (for blog posts) ──

export function generateArticleSchema({
  title,
  description,
  url,
  datePublished,
  authorName,
  authorRole,
  section,
  keywords,
}: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  authorName: string;
  authorRole: string;
  section: string;
  keywords: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE_URL}${url}`,
    datePublished,
    author: {
      "@type": "Person",
      name: authorName,
      jobTitle: authorRole,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.svg`,
      },
    },
    articleSection: section,
    keywords: keywords.join(", "),
  };
}

// ── WebPage (generic, for static pages) ──

export function generateWebPageSchema({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: `${SITE_URL}${url}`,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

// ── Helper: Combine multiple schemas into one script ──

export function combineSchemas(...schemas: object[]) {
  // If only one schema, return it directly
  if (schemas.length === 1) return schemas[0];
  // Multiple schemas use @graph
  return {
    "@context": "https://schema.org",
    "@graph": schemas,
  };
}
