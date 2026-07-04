/**
 * SEO-Aware Slug Generator — Converts CSV group names and keyword phrases
 * into clean, SEO-optimized URL slugs.
 *
 * Handles special cases like:
 * - "consultante" → "consultant" (common misspelling normalization)
 * - Location abbreviations (ca, nc, fl, tx, uk, usa)
 * - Truncated names (expert sri → expert sri lanka)
 */

// ── Normalization map for common CSV group misspellings/abbreviations ──
const GROUP_NORMALIZE: Record<string, string> = {
  "consultante": "consultant",
  "consultante freelance": "freelance consultant",
  "consultante london": "consultant london",
  "consultante austin": "consultant austin",
  "consultante india": "consultant india",
  "consultante services": "consultant services",
  "marketing consultante": "marketing consultant",
  "freelance consultante": "freelance consultant",
  "local consultante": "local consultant",
  "expert consultante": "expert consultant",
  "hire consultante": "hire consultant",
  "technical consultante": "technical consultant",
  "jose ca": "san jose ca",
  "expert sri": "expert sri lanka",
  "service sri": "service sri lanka",
  "company sri": "company sri lanka",
  "expert los": "expert los angeles",
  "expert san": "expert san jose",
};

// ── SEO slug overrides for known groups → desired URL slug ──
const SLUG_OVERRIDES: Record<string, string> = {
  // Services
  "search engine": "seo-services",
  "search engine optimization": "seo-services",
  "engine optimization": "seo-services",
  "optimization services": "seo-services",
  "expert services": "seo-services",
  "professional services": "seo-services",
  "local services": "local-seo",
  "services local": "local-seo",
  "local marketing": "local-seo",
  "content writer": "content-writing",
  "content writing": "content-writing",
  "content writing company": "content-writing",
  "writing jobs": "content-writing",
  "writer jobs": "content-writing",
  "digital marketing": "digital-marketing",
  "digital marketing expert": "digital-marketing",
  "marketing expert": "digital-marketing",
  "marketing experts": "digital-marketing",
  "marketing services": "digital-marketing",
  "marketing specialist": "digital-marketing",
  "internet marketing": "digital-marketing",
  "marketing consultante": "digital-marketing",
  "technical consultante": "technical-seo",
  "technical audit": "technical-seo",
  "wordpress expert": "wordpress-seo",
  "expert wordpress": "wordpress-seo",
  "shopify expert": "shopify-seo",
  "ecommerce experts": "ecommerce-seo",
  "web design": "web-design",
  "web design services": "web-design",
  "web expert": "web-design",
  "google expert": "google-seo",
  "small business": "small-business",
  "virtual assistant": "virtual-assistant",
  "freelance expert": "freelance",
  "freelance experts": "freelance",
  "freelance services": "freelance",
  "freelance specialist": "freelance",
  "freelance specialists": "freelance",
  "freelance consultante": "freelance",
  "freelance jobs": "freelance",
  "freelancer india": "freelance",
  "content marketing": "content-writing",

  // Locations
  "sri lanka": "sri-lanka",
  "services sri lanka": "sri-lanka",
  "company sri lanka": "sri-lanka",
  "expert sri lanka": "sri-lanka",
  "expert sri": "sri-lanka",
  "service sri": "sri-lanka",
  "company sri": "sri-lanka",
  "expert india": "india",
  "experts india": "india",
  "hire expert india": "india",
  "company india": "india",
  "services india": "india",
  "freelancer india": "india",
  "consultante india": "india",
  "expert delhi": "india",
  "specialist philippines": "philippines",
  "company philippines": "philippines",
  "expert philippines": "philippines",
  "experts pakistan": "pakistan",
  "expert pakistan": "pakistan",
  "services pakistan": "pakistan",
  "expert bangladesh": "bangladesh",
  "company nepal": "nepal",
  "top company": "nepal",
  "expert usa": "usa",
  "san jose": "san-jose-ca",
  "jose ca": "san-jose-ca",
  "san jose ca": "san-jose-ca",
  "consultant san jose": "san-jose-ca",
  "expert san": "san-jose-ca",
  "los angeles": "los-angeles",
  "expert los": "los-angeles",
  "expert los angeles": "los-angeles",
  "san francisco": "san-francisco",
  "las vegas": "las-vegas",
  "colorado springs": "colorado-springs",
  "expert denver": "denver",
  "charlotte nc": "charlotte-nc",
  "miami fl": "miami-fl",
  "expert york": "new-york",
  "consultante austin": "austin-tx",
  "expert uk": "uk",
  "services uk": "uk",
  "expert london": "london",
  "london expert": "london",
  "specialist london": "london",
  "consultante london": "london",
  "expert dubai": "dubai",
  "experts dubai": "dubai",
  "abu dhabi": "abu-dhabi",
  "south africa": "south-africa",
  "costa rica": "costa-rica",
  "expert vancouver": "vancouver",

  // Hire
  "hire expert": "seo-expert",
  "expert hire": "seo-expert",
  "dedicated expert": "seo-expert",
  "find expert": "seo-expert",
  "hire company": "seo-company",
  "hiring company": "seo-company",
  "hire specialist": "seo-specialist",
  "hire freelance": "freelance-seo",
  "hire local": "local-seo-expert",
  "local expert": "local-seo-expert",
  "local experts": "local-seo-expert",
  "local company": "local-seo-expert",
  "local specialist": "local-seo-expert",
  "local consultante": "local-seo-expert",
  "local agency": "local-seo-expert",
  "professional local": "local-seo-expert",
  "hire consultante": "seo-consultant",
  "expert consultante": "seo-consultant",
  "consultante services": "seo-consultant",
  "hire copywriter": "seo-copywriter",
  "top expert": "top-seo-experts",
  "top experts": "top-seo-experts",

  // Non-page groups (informational, no dedicated page)
  "jobs description": "_skip",
  "jobs boards": "_skip",
  "jobs remote": "_skip",
  "work home": "_skip",
  "hourly rates": "_skip",
};

/**
 * Convert a CSV group name into a clean, SEO-optimized URL slug.
 * Uses the override map for precise control, falls back to
 * algorithmic slugification.
 */
export function groupToSlug(group: string): string {
  const normalized = group.toLowerCase().trim();

  // Check override map first
  if (SLUG_OVERRIDES[normalized]) {
    return SLUG_OVERRIDES[normalized];
  }

  // Fallback: normalize "consultante" → "consultant", then slugify
  let text = normalized;
  for (const [misspelling, correction] of Object.entries(GROUP_NORMALIZE)) {
    if (text === misspelling) {
      text = correction;
      break;
    }
  }

  return text
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Determine the page type for a given CSV group.
 * Returns: "service" | "location" | "hire" | "skip"
 */
export function groupToPageType(group: string): "service" | "location" | "hire" | "skip" {
  const slug = groupToSlug(group);

  if (slug === "_skip") return "skip";

  // Hire patterns
  if (
    group.startsWith("hire ") ||
    group.includes("hire ") ||
    ["seo-expert", "seo-company", "seo-specialist", "freelance-seo", "local-seo-expert", "seo-consultant", "seo-copywriter", "top-seo-experts"].includes(slug)
  ) {
    return "hire";
  }

  // Location patterns
  const locationSlugs = [
    "sri-lanka", "india", "philippines", "pakistan", "bangladesh", "nepal",
    "usa", "san-jose-ca", "los-angeles", "san-francisco", "las-vegas",
    "colorado-springs", "denver", "charlotte-nc", "miami-fl", "new-york",
    "austin-tx", "uk", "london", "dubai", "abu-dhabi", "south-africa",
    "costa-rica", "vancouver",
  ];
  if (locationSlugs.includes(slug)) return "location";

  // Service patterns
  const serviceSlugs = [
    "seo-services", "local-seo", "content-writing", "digital-marketing",
    "technical-seo", "wordpress-seo", "shopify-seo", "ecommerce-seo",
    "web-design", "google-seo", "freelance", "small-business", "virtual-assistant",
  ];
  if (serviceSlugs.includes(slug)) return "service";

  return "skip";
}

/**
 * Generate a human-readable page title from a CSV group name.
 */
export function groupToTitle(group: string): string {
  const normalized = group.toLowerCase().trim();

  // Apply normalization
  let text = GROUP_NORMALIZE[normalized] ?? normalized;

  // Title case
  return text
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bSeo\b/g, "SEO")
    .replace(/\bUk\b/g, "UK")
    .replace(/\bUsa\b/g, "USA")
    .replace(/\bCa\b/g, "CA")
    .replace(/\bNc\b/g, "NC")
    .replace(/\bFl\b/g, "FL")
    .replace(/\bTx\b/g, "TX");
}

/**
 * Basic slugify — converts any text to a URL-safe slug.
 * Enhanced version of the original slugify.ts with Unicode handling.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Deslugify — converts a URL slug back to a title-cased string.
 */
export function deslugify(slug: string): string {
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\bSeo\b/g, "SEO");
}

/**
 * Validate a slug format.
 */
export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}
