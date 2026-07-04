import { buildKeywordClusters, getClusterBySlug, getClustersByType } from "./keyword-cluster";
import { countKeywordsForGroups, getKeywordsForGroups } from "./csv-parser";
import type { KeywordCluster } from "./keyword-cluster";
import type { Service, Location, HirePage, PageSEO } from "./types";

/**
 * Page Data Generator — Transforms keyword clusters into fully structured
 * page data objects ready for dynamic page rendering.
 *
 * This is the bridge between raw CSV data and the typed data structures
 * used by Next.js page components.
 */

// ── Service Page Generation ──

// Icon mapping for known service slugs
const SERVICE_ICONS: Record<string, string> = {
  "seo-services": "Search",
  "local-seo": "MapPin",
  "content-writing": "FileText",
  "digital-marketing": "Globe",
  "technical-seo": "Wrench",
  "wordpress-seo": "Code2",
  "shopify-seo": "ShoppingCart",
  "ecommerce-seo": "Store",
  "consulting": "MessageSquare",
  "web-design": "Layout",
  "google-seo": "Chrome",
  "freelance": "User",
  "small-business": "Building2",
  "virtual-assistant": "Headphones",
};

// Descriptive data for known services (title, description, features)
const SERVICE_META: Record<string, {
  title: string;
  shortTitle: string;
  description: string;
  heroSubtitle: string;
  features: string[];
}> = {
  "seo-services": {
    title: "SEO Services Hub",
    shortTitle: "SEO Services",
    description: "Comprehensive SEO services designed to boost your online visibility, drive organic traffic, and increase conversions. From technical audits to content optimization, we cover every aspect of search engine optimization.",
    heroSubtitle: "Dominate Search Rankings with Data-Driven SEO Strategies That Deliver Real Results",
    features: ["Full-spectrum SEO audits and strategy development", "On-page and off-page optimization techniques", "Keyword research and competitive analysis", "Monthly performance reporting and insights", "Search engine optimization for all major platforms", "Dedicated account manager and SEO team"],
  },
  "local-seo": {
    title: "Local SEO Services",
    shortTitle: "Local SEO",
    description: "Boost your local search presence and attract nearby customers with our proven local SEO strategies. We optimize your Google Business Profile, manage local citations, and drive foot traffic to your business.",
    heroSubtitle: "Get Found by Local Customers Searching for Your Services Right Now",
    features: ["Google Business Profile optimization", "Local citation building and management", "NAP consistency audits across directories", "Local keyword targeting and content strategy", "Review management and reputation building", "Location-specific landing page creation"],
  },
  "content-writing": {
    title: "SEO Content Writing Services",
    shortTitle: "Content Writing",
    description: "Engage your audience and climb search rankings with professionally crafted SEO content. Our writers create compelling, keyword-optimized content that resonates with both readers and search engines.",
    heroSubtitle: "Content That Ranks, Converts, and Establishes Your Authority Online",
    features: ["Keyword-optimized blog posts and articles", "SEO website copy and landing pages", "Content strategy and editorial calendar", "Meta descriptions and title tag optimization", "Content gap analysis and topic clustering", "E-commerce product description writing"],
  },
  "digital-marketing": {
    title: "Digital Marketing SEO Services",
    shortTitle: "Digital Marketing",
    description: "Integrate SEO with your broader digital marketing strategy for maximum impact. We combine search optimization with content marketing, social media, and paid advertising for holistic growth.",
    heroSubtitle: "Unify Your Digital Marketing and SEO for Exponential Business Growth",
    features: ["Integrated SEO and digital marketing strategy", "Social media SEO integration", "Content marketing with SEO focus", "PPC and organic search synergy", "Marketing automation and SEO workflows", "Multi-channel performance tracking"],
  },
  "technical-seo": {
    title: "Technical SEO Services",
    shortTitle: "Technical SEO",
    description: "Fix the underlying technical issues holding your site back from ranking. Our technical SEO experts perform deep crawls, optimize site architecture, and ensure search engines can efficiently index your content.",
    heroSubtitle: "Build a Rock-Solid Technical Foundation for Search Engine Success",
    features: ["Comprehensive technical SEO audits", "Site speed and Core Web Vitals optimization", "Crawl error identification and resolution", "Schema markup and structured data implementation", "XML sitemap and robots.txt optimization", "JavaScript SEO and rendering fixes"],
  },
  "wordpress-seo": {
    title: "WordPress SEO Services",
    shortTitle: "WordPress SEO",
    description: "Maximize your WordPress website's search potential with specialized optimization. We handle plugin configuration, theme optimization, speed improvements, and content strategies tailored for WordPress.",
    heroSubtitle: "Unlock the Full SEO Potential of Your WordPress Website",
    features: ["WordPress-specific SEO plugin setup and configuration", "Theme and plugin performance optimization", "WordPress site speed enhancement", "Permalink and URL structure optimization", "WordPress security and SEO best practices", "Content management and publishing workflow"],
  },
  "shopify-seo": {
    title: "Shopify SEO Services",
    shortTitle: "Shopify SEO",
    description: "Drive more organic traffic and sales to your Shopify store with expert optimization. We specialize in Shopify-specific SEO techniques that improve product visibility and category rankings.",
    heroSubtitle: "Scale Your Shopify Store with SEO That Turns Browsers into Buyers",
    features: ["Shopify store SEO audit and strategy", "Product page optimization for search visibility", "Collection and category page SEO", "Shopify app recommendations for SEO", "Technical SEO for Shopify themes", "Shopify-specific structured data implementation"],
  },
  "ecommerce-seo": {
    title: "E-Commerce SEO Services",
    shortTitle: "E-Commerce SEO",
    description: "Increase your online store's visibility and revenue with targeted e-commerce SEO. We optimize product pages, improve category structures, and implement strategies that drive qualified purchase-ready traffic.",
    heroSubtitle: "Attract Ready-to-Buy Customers to Your Online Store with Expert SEO",
    features: ["E-commerce site architecture optimization", "Product page SEO and conversion optimization", "Category and filter page optimization", "Rich snippets and product schema markup", "E-commerce keyword research and mapping", "Competitor analysis and market positioning"],
  },
  "consulting": {
    title: "SEO Consulting Services",
    shortTitle: "SEO Consulting",
    description: "Get expert guidance on your SEO strategy from seasoned consultants who understand the ever-evolving search landscape. We provide actionable recommendations and roadmaps tailored to your business goals.",
    heroSubtitle: "Strategic SEO Guidance from Consultants Who've Driven Millions in Revenue",
    features: ["One-on-one SEO strategy sessions", "Comprehensive site audit and recommendations", "Competitive landscape analysis", "SEO roadmap and priority planning", "Team training and knowledge transfer", "Algorithm update impact assessments"],
  },
  "web-design": {
    title: "Web Design & SEO Services",
    shortTitle: "Web Design & SEO",
    description: "Get a beautiful, high-performing website designed with SEO at its core. Our web design and SEO services ensure your site looks great and ranks well from day one.",
    heroSubtitle: "Stunning Websites That Look Amazing and Rank Even Better",
    features: ["SEO-first web design and development", "Mobile-responsive design optimization", "Conversion-focused layout and UX design", "Fast-loading, performance-optimized builds", "On-page SEO built into the design process", "Ongoing maintenance and SEO monitoring"],
  },
  "google-seo": {
    title: "Google SEO Services",
    shortTitle: "Google SEO",
    description: "Master Google's search algorithms with our specialized Google SEO services. We stay ahead of algorithm updates and leverage Google's tools to maximize your visibility on the world's largest search engine.",
    heroSubtitle: "Dominate Google Search Results with Proven Optimization Strategies",
    features: ["Google algorithm update monitoring and adaptation", "Google Search Console optimization", "Google Business Profile management", "Core Web Vitals and page experience optimization", "Google Discover and featured snippet targeting", "Google Ads and organic search synergy"],
  },
  "freelance": {
    title: "Freelance SEO Services",
    shortTitle: "Freelance SEO",
    description: "Access top-tier SEO talent without the overhead of a full agency. Our freelance SEO professionals deliver expert-level optimization with the flexibility and personal attention your business deserves.",
    heroSubtitle: "Expert SEO Without the Agency Price Tag — Personal, Flexible, Effective",
    features: ["Flexible engagement models and pricing", "Direct communication with your SEO specialist", "Personalized strategy and attention", "Quick turnaround and agile execution", "Freelance SEO expert matching", "No long-term contract requirements"],
  },
  "small-business": {
    title: "Small Business SEO Services",
    shortTitle: "Small Business SEO",
    description: "Affordable SEO solutions tailored for small businesses that want to compete with larger competitors. We focus on high-impact strategies that deliver the best ROI for your budget.",
    heroSubtitle: "Level the Playing Field — Big-Brand SEO Results for Small-Business Budgets",
    features: ["Budget-friendly SEO packages for small businesses", "Local SEO to dominate your service area", "Quick-win optimization strategies", "Scalable plans that grow with your business", "Transparent pricing with no hidden fees", "ROI-focused keyword targeting"],
  },
  "virtual-assistant": {
    title: "SEO Virtual Assistant Services",
    shortTitle: "SEO Virtual Assistant",
    description: "Delegate your SEO tasks to skilled virtual assistants who handle everything from content optimization to reporting. Get consistent SEO support without the cost of a full-time hire.",
    heroSubtitle: "Your Dedicated SEO Support System — Affordable, Reliable, Always On",
    features: ["SEO task management and execution", "Content optimization and publishing", "Rank tracking and performance reporting", "Link building outreach and monitoring", "Social media SEO coordination", "Administrative SEO support"],
  },
};

/**
 * Generate a Service page data object from a keyword cluster.
 */
export function generateServiceData(cluster: KeywordCluster): Service {
  const meta = SERVICE_META[cluster.slug];

  return {
    slug: cluster.slug,
    title: meta?.title ?? cluster.title + " SEO Services",
    shortTitle: meta?.shortTitle ?? cluster.title,
    description: meta?.description ?? generateDescription(cluster, "service"),
    heroSubtitle: meta?.heroSubtitle ?? generateHeroSubtitle(cluster, "service"),
    features: meta?.features ?? generateFeatures(cluster),
    csvGroups: cluster.csvGroups,
    keywordCount: cluster.keywordCount,
    icon: SERVICE_ICONS[cluster.slug] ?? "Search",
  };
}

// ── Location Page Generation ──

const LOCATION_META: Record<string, {
  name: string;
  region: string;
  country: string;
  cities: string[];
  coordinates: { lat: number; lng: number };
}> = {
  "sri-lanka": { name: "Sri Lanka", region: "Asia", country: "Sri Lanka", cities: ["Colombo", "Kandy", "Galle", "Jaffna", "Negombo", "Batticaloa"], coordinates: { lat: 7.8731, lng: 80.7718 } },
  "india": { name: "India", region: "Asia", country: "India", cities: ["New Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Kolkata", "Pune"], coordinates: { lat: 20.5937, lng: 78.9629 } },
  "philippines": { name: "Philippines", region: "Asia", country: "Philippines", cities: ["Manila", "Cebu City", "Davao", "Quezon City", "Makati"], coordinates: { lat: 12.8797, lng: 121.774 } },
  "pakistan": { name: "Pakistan", region: "Asia", country: "Pakistan", cities: ["Lahore", "Karachi", "Islamabad", "Faisalabad", "Rawalpindi"], coordinates: { lat: 30.3753, lng: 69.3451 } },
  "bangladesh": { name: "Bangladesh", region: "Asia", country: "Bangladesh", cities: ["Dhaka", "Chittagong", "Sylhet", "Rajshahi", "Khulna"], coordinates: { lat: 23.685, lng: 90.3563 } },
  "nepal": { name: "Nepal", region: "Asia", country: "Nepal", cities: ["Kathmandu", "Pokhara", "Lalitpur", "Bharatpur", "Biratnagar"], coordinates: { lat: 28.3949, lng: 84.124 } },
  "usa": { name: "United States", region: "North America", country: "United States", cities: ["New York", "Los Angeles", "Chicago", "San Francisco", "Miami"], coordinates: { lat: 37.0902, lng: -95.7129 } },
  "san-jose-ca": { name: "San Jose, CA", region: "North America", country: "United States", cities: ["San Jose", "Santa Clara", "Sunnyvale", "Cupertino", "Milpitas"], coordinates: { lat: 37.3382, lng: -121.8863 } },
  "los-angeles": { name: "Los Angeles", region: "North America", country: "United States", cities: ["Los Angeles", "Beverly Hills", "Santa Monica", "Hollywood", "Pasadena"], coordinates: { lat: 34.0522, lng: -118.2437 } },
  "san-francisco": { name: "San Francisco", region: "North America", country: "United States", cities: ["San Francisco", "Oakland", "Berkeley", "Daly City"], coordinates: { lat: 37.7749, lng: -122.4194 } },
  "las-vegas": { name: "Las Vegas", region: "North America", country: "United States", cities: ["Las Vegas", "Henderson", "Paradise", "North Las Vegas", "Spring Valley"], coordinates: { lat: 36.1699, lng: -115.1398 } },
  "colorado-springs": { name: "Colorado Springs", region: "North America", country: "United States", cities: ["Colorado Springs", "Cimarron Hills", "Fountain", "Security-Widefield"], coordinates: { lat: 38.8339, lng: -104.8214 } },
  "denver": { name: "Denver", region: "North America", country: "United States", cities: ["Denver", "Aurora", "Lakewood", "Arvada", "Centennial"], coordinates: { lat: 39.7392, lng: -104.9903 } },
  "charlotte-nc": { name: "Charlotte, NC", region: "North America", country: "United States", cities: ["Charlotte", "Gastonia", "Concord", "Rock Hill", "Huntersville"], coordinates: { lat: 35.2271, lng: -80.8431 } },
  "miami-fl": { name: "Miami, FL", region: "North America", country: "United States", cities: ["Miami", "Miami Beach", "Coral Gables", "Hialeah", "Doral"], coordinates: { lat: 25.7617, lng: -80.1918 } },
  "new-york": { name: "New York", region: "North America", country: "United States", cities: ["New York City", "Brooklyn", "Queens", "Manhattan", "Jersey City"], coordinates: { lat: 40.7128, lng: -74.006 } },
  "austin-tx": { name: "Austin, TX", region: "North America", country: "United States", cities: ["Austin", "Round Rock", "Cedar Park", "Georgetown", "Pflugerville"], coordinates: { lat: 30.2672, lng: -97.7431 } },
  "uk": { name: "United Kingdom", region: "Europe", country: "United Kingdom", cities: ["London", "Manchester", "Birmingham", "Leeds", "Edinburgh", "Bristol"], coordinates: { lat: 55.3781, lng: -3.436 } },
  "london": { name: "London", region: "Europe", country: "United Kingdom", cities: ["City of London", "Westminster", "Camden", "Southwark", "Islington", "Hackney"], coordinates: { lat: 51.5074, lng: -0.1278 } },
  "dubai": { name: "Dubai", region: "Middle East", country: "United Arab Emirates", cities: ["Dubai Marina", "Downtown Dubai", "Business Bay", "Jumeirah", "Deira"], coordinates: { lat: 25.2048, lng: 55.2708 } },
  "abu-dhabi": { name: "Abu Dhabi", region: "Middle East", country: "United Arab Emirates", cities: ["Abu Dhabi City", "Al Ain", "Khalifa City", "Al Reef", "Mohammed Bin Zayed City"], coordinates: { lat: 24.4539, lng: 54.3773 } },
  "south-africa": { name: "South Africa", region: "Africa", country: "South Africa", cities: ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Port Elizabeth"], coordinates: { lat: -30.5595, lng: 22.9375 } },
  "costa-rica": { name: "Costa Rica", region: "Central America", country: "Costa Rica", cities: ["San José", "Heredia", "Alajuela", "Cartago", "Liberia"], coordinates: { lat: 9.7489, lng: -83.7534 } },
  "vancouver": { name: "Vancouver", region: "Canada", country: "Canada", cities: ["Vancouver", "Burnaby", "Richmond", "Surrey", "North Vancouver"], coordinates: { lat: 49.2827, lng: -123.1207 } },
};

/**
 * Generate a Location page data object from a keyword cluster.
 */
export function generateLocationData(cluster: KeywordCluster): Location {
  const meta = LOCATION_META[cluster.slug];
  const locationName = meta?.name ?? cluster.title;

  return {
    slug: cluster.slug,
    name: locationName,
    region: meta?.region ?? "International",
    country: meta?.country ?? locationName,
    description: generateDescription(cluster, "location"),
    csvGroups: cluster.csvGroups,
    keywordCount: cluster.keywordCount,
    cities: meta?.cities ?? [],
    coordinates: meta?.coordinates ?? { lat: 0, lng: 0 },
  };
}

// ── Hire Page Generation ──

const HIRE_META: Record<string, {
  title: string;
  description: string;
  heroSubtitle: string;
  engagementTypes: string[];
  icon: string;
}> = {
  "seo-expert": {
    title: "Hire SEO Expert",
    description: "Find and hire the perfect SEO expert for your business. Our vetted SEO professionals bring years of experience, proven results, and data-driven strategies to elevate your search rankings and organic traffic.",
    heroSubtitle: "Connect with Top SEO Experts Ready to Transform Your Online Presence",
    engagementTypes: ["Full-time", "Part-time", "Contract", "Project-based", "Retainer"],
    icon: "UserCheck",
  },
  "seo-company": {
    title: "Hire SEO Company",
    description: "Partner with a professional SEO company that delivers measurable results. Our recommended SEO agencies offer full-service optimization with dedicated teams, comprehensive strategies, and transparent reporting.",
    heroSubtitle: "Find the Right SEO Agency to Scale Your Business to New Heights",
    engagementTypes: ["Monthly Retainer", "Project-based", "Performance-based", "Custom Package"],
    icon: "Building",
  },
  "seo-specialist": {
    title: "Hire SEO Specialist",
    description: "Hire a dedicated SEO specialist with deep expertise in your industry. Our specialists focus on the specific tactics and strategies that drive results for your niche.",
    heroSubtitle: "Specialized SEO Talent for Targeted, High-Impact Results",
    engagementTypes: ["Full-time", "Part-time", "Contract", "Freelance"],
    icon: "Target",
  },
  "freelance-seo": {
    title: "Hire Freelance SEO",
    description: "Hire a skilled freelance SEO professional for flexible, cost-effective optimization. Our freelance SEO experts deliver agency-quality results with personalized attention.",
    heroSubtitle: "Freelance SEO Talent — Flexible, Affordable, and Effective",
    engagementTypes: ["Project-based", "Hourly", "Monthly Retainer", "Freelance Contract"],
    icon: "Briefcase",
  },
  "local-seo-expert": {
    title: "Hire Local SEO Expert",
    description: "Hire a local SEO expert who knows your market inside and out. Our local SEO professionals specialize in Google Business Profile optimization and local citations.",
    heroSubtitle: "Local SEO Experts Who Know How to Get Your Business Found Nearby",
    engagementTypes: ["Full-time", "Part-time", "Project-based", "Monthly Retainer"],
    icon: "MapPin",
  },
  "seo-consultant": {
    title: "Hire SEO Consultant",
    description: "Engage an experienced SEO consultant for strategic guidance and expert recommendations. Our consultants provide unbiased audits and actionable roadmaps.",
    heroSubtitle: "Strategic SEO Advisory from Seasoned Industry Consultants",
    engagementTypes: ["Hourly Consulting", "Project-based Audit", "Monthly Advisory", "Retainer"],
    icon: "MessageCircle",
  },
  "seo-copywriter": {
    title: "Hire SEO Copywriter",
    description: "Hire a professional SEO copywriter who crafts content that ranks and converts. Our SEO copywriters combine persuasive writing with keyword optimization.",
    heroSubtitle: "Copy That Ranks, Engages, and Converts — Written by SEO Professionals",
    engagementTypes: ["Per Project", "Per Word", "Monthly Retainer", "Contract"],
    icon: "PenTool",
  },
  "top-seo-experts": {
    title: "Top SEO Experts",
    description: "Discover and engage the world's top SEO experts for your business. Our curated network includes award-winning professionals with track records of driving exceptional organic growth.",
    heroSubtitle: "The World's Best SEO Talent — Curated, Verified, and Ready to Deliver",
    engagementTypes: ["Advisory Board", "Strategic Partnership", "Project-based", "Retainer"],
    icon: "Award",
  },
};

/**
 * Generate a HirePage data object from a keyword cluster.
 */
export function generateHireData(cluster: KeywordCluster): HirePage {
  const meta = HIRE_META[cluster.slug];

  return {
    slug: cluster.slug,
    title: meta?.title ?? "Hire " + cluster.title,
    description: meta?.description ?? generateDescription(cluster, "hire"),
    heroSubtitle: meta?.heroSubtitle ?? generateHeroSubtitle(cluster, "hire"),
    csvGroups: cluster.csvGroups,
    keywordCount: cluster.keywordCount,
    engagementTypes: meta?.engagementTypes ?? ["Full-time", "Part-time", "Contract", "Retainer"],
    icon: meta?.icon ?? "UserCheck",
  };
}

// ── Bulk Generation ──

/**
 * Generate all page data from the CSV pipeline.
 * Returns typed arrays for each page type.
 */
export function generateAllPageData() {
  const clusters = buildKeywordClusters();

  return {
    services: clusters.services.map(generateServiceData),
    locations: clusters.locations.map(generateLocationData),
    hire: clusters.hire.map(generateHireData),
    stats: clusters.stats,
  };
}

/**
 * Generate SEO metadata for a dynamically generated page.
 */
export function generateDynamicPageSEO(
  slug: string,
  pageType: "service" | "location" | "hire"
): PageSEO {
  const cluster = getClusterBySlug(slug);
  if (!cluster) {
    return { title: slug, description: "", keywords: [] };
  }

  const title = pageType === "location"
    ? `SEO Services in ${cluster.title}`
    : cluster.title + (pageType === "service" ? " — SEO Expert Pro" : " — SEO Expert Pro");

  return {
    title,
    description: generateDescription(cluster, pageType),
    keywords: cluster.keywords.slice(0, 30), // Top 30 keywords for meta
    canonical: `https://seoexpertpro.com/${pageType === "service" ? "seo-services" : pageType === "location" ? "locations" : "hire"}/${slug}`,
  };
}

// ── Helpers ──

function generateDescription(cluster: KeywordCluster, pageType: "service" | "location" | "hire"): string {
  const name = cluster.title;

  if (pageType === "location") {
    return `Professional SEO services in ${name}, delivering expert search engine optimization for businesses across the region. Our ${name} SEO specialists provide data-driven strategies tailored to the local market, helping you dominate search rankings and drive organic growth.`;
  }

  if (pageType === "hire") {
    return `Looking to ${name.toLowerCase()}? Connect with vetted SEO professionals who deliver measurable results. Flexible engagement models, transparent reporting, and strategies tailored to your business goals.`;
  }

  // Service
  return `Expert ${name.toLowerCase()} services designed to boost your online visibility and drive organic growth. Our team delivers data-driven strategies, technical excellence, and measurable results for businesses of all sizes.`;
}

function generateHeroSubtitle(cluster: KeywordCluster, pageType: "service" | "location" | "hire"): string {
  if (pageType === "location") {
    return `Expert SEO Services Driving Growth Across ${cluster.title}`;
  }
  if (pageType === "hire") {
    return `Find and Engage the Right ${cluster.title} for Your Business`;
  }
  return `${cluster.title} That Deliver Measurable Results for Your Business`;
}

function generateFeatures(cluster: KeywordCluster): string[] {
  // Extract common patterns from keywords to generate feature hints
  const keywords = cluster.keywords.slice(0, 10);
  return keywords.map((kw) => {
    // Convert keyword to feature-like phrase
    return kw
      .replace(/^(best|top|hire|find|professional|expert)\s+/i, "")
      .replace(/\bseo\b/gi, "SEO")
      .split(" ")
      .map((w, i) => i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w)
      .join(" ");
  });
}
