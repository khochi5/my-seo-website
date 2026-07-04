/**
 * SEO Page Data Adapter — Transforms typed page data (Service, Location,
 * HirePage) into a unified SEOPageConfig that the shared SEOPageTemplate
 * can render.
 *
 * This is the bridge between the CSV data pipeline and the reusable
 * template component. Each page type maps to the same config shape,
 * with optional sections that adapt per page type.
 */

import type { Service, Location, HirePage, FAQItem } from "./types";
import type { Metadata } from "next";
import { services } from "@/lib/data";
import { faqItems } from "@/data/faq";

// ── Unified Page Config ──

export interface SEOPageConfig {
  /** Page type determines which sections are rendered */
  pageType: "service" | "location" | "hire";

  // SEO metadata
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  keywords: string[];

  // Hero section
  h1: string;
  heroSubtitle: string;
  heroDescription: string;
  breadcrumbs: { label: string; href?: string }[];

  // Overview section — intro text + optional stats
  overview: {
    title: string;
    body: string;
    extendedBody?: string;
    stats?: { label: string; value: string }[];
  };

  // Features section — feature cards grid (services)
  features?: {
    sectionTitle: string;
    sectionSubtitle?: string;
    items: { icon: string; title: string; description: string }[];
  };

  // Badges section — tag cloud (cities, engagement types)
  badges?: {
    sectionTitle: string;
    sectionDescription?: string;
    items: string[];
  };

  // Service links — cards linking to available services (locations)
  serviceLinks?: {
    sectionTitle: string;
    items: { slug: string; title: string; description: string }[];
  };

  // Process/How it works steps
  process?: {
    sectionTitle: string;
    steps: { title: string; description: string }[];
  };

  // FAQ section
  faq?: {
    items: { question: string; answer: string }[];
  };

  // Internal links — related services + locations
  relatedLinks?: {
    showServices?: boolean;
    currentServiceSlug?: string;
    showLocations?: boolean;
  };

  // CTA section
  cta: {
    title: string;
    description: string;
    buttonText: string;
    buttonHref: string;
  };
}

// ── Service → SEOPageConfig ──

const SERVICE_FEATURE_DESCRIPTIONS: Record<string, string[]> = {
  "seo-services": [
    "Comprehensive site audits uncovering hidden ranking opportunities across every page of your website.",
    "Data-driven on-page and off-page optimization tailored to your industry and competitive landscape.",
    "Deep keyword research identifying high-intent search terms that drive qualified organic traffic.",
    "Monthly performance reports with actionable insights so you always know your ROI.",
    "Platform-specific strategies for Google, Bing, and emerging search engines.",
    "A dedicated account manager and SEO team ensuring consistent execution and clear communication.",
  ],
  "local-seo": [
    "Google Business Profile optimization to dominate the local pack and attract nearby customers.",
    "Systematic local citation building across directories to strengthen your NAP consistency.",
    "NAP consistency audits ensuring your name, address, and phone are accurate everywhere online.",
    "Location-specific keyword targeting and content strategies for your service areas.",
    "Review management and reputation building to earn trust and improve local rankings.",
    "Location-specific landing page creation targeting the cities and neighborhoods you serve.",
  ],
  "content-writing": [
    "Keyword-optimized blog posts and articles that rank while engaging your target audience.",
    "SEO website copy and landing pages crafted to convert visitors into customers.",
    "Content strategy and editorial calendar planning aligned with your SEO goals.",
    "Meta descriptions and title tag optimization for higher click-through rates.",
    "Content gap analysis and topic clustering to capture untapped search opportunities.",
    "E-commerce product description writing that drives both rankings and sales.",
  ],
  "digital-marketing": [
    "Integrated SEO and digital marketing strategy that aligns all your channels for compounding growth.",
    "Social media SEO integration amplifying your content reach and driving engagement signals.",
    "Content marketing with an SEO focus ensuring every piece contributes to your search visibility.",
    "PPC and organic search synergy maximizing your visibility across paid and unpaid results.",
    "Marketing automation workflows that incorporate SEO triggers for timely, relevant outreach.",
    "Multi-channel performance tracking giving you a unified view of your digital marketing ROI.",
  ],
  "technical-seo": [
    "Comprehensive technical SEO audits identifying crawl issues, indexation problems, and architecture flaws.",
    "Site speed and Core Web Vitals optimization delivering faster load times and better user experience.",
    "Crawl error identification and resolution ensuring search engines can access all your important pages.",
    "Schema markup and structured data implementation for rich snippets and enhanced search results.",
    "XML sitemap and robots.txt optimization guiding search engines to your most valuable content.",
    "JavaScript SEO and rendering fixes ensuring dynamic content is properly indexed.",
  ],
  "wordpress-seo": [
    "WordPress-specific SEO plugin setup and configuration tailored to your site's unique needs.",
    "Theme and plugin performance optimization removing bloat that slows your site down.",
    "WordPress site speed enhancement through caching, image optimization, and code minification.",
    "Permalink and URL structure optimization for clean, keyword-rich page addresses.",
    "WordPress security hardening that also protects your SEO from hacking and spam penalties.",
    "Content management and publishing workflow setup for consistent, SEO-friendly output.",
  ],
  "shopify-seo": [
    "Shopify store SEO audit and strategy covering product pages, collections, and site architecture.",
    "Product page optimization for search visibility and conversion rate improvement.",
    "Collection and category page SEO ensuring your store structure supports both users and crawlers.",
    "Shopify app recommendations for SEO functionality without compromising site performance.",
    "Technical SEO for Shopify themes addressing duplicate content, redirect chains, and URL issues.",
    "Shopify-specific structured data implementation for product rich results and reviews.",
  ],
  "ecommerce-seo": [
    "E-commerce site architecture optimization creating intuitive navigation and crawl paths.",
    "Product page SEO and conversion optimization driving both rankings and revenue.",
    "Category and filter page optimization targeting high-volume shopping keywords.",
    "Rich snippets and product schema markup for enhanced visibility in search results.",
    "E-commerce keyword research and mapping aligning search intent with your product catalog.",
    "Competitor analysis and market positioning to identify gaps and capitalize on opportunities.",
  ],
  "consulting": [
    "One-on-one SEO strategy sessions with senior consultants who understand your business goals.",
    "Comprehensive site audits with prioritized recommendations and expected impact estimates.",
    "Competitive landscape analysis revealing your competitors' strategies and vulnerabilities.",
    "SEO roadmap and priority planning so you invest in the highest-impact activities first.",
    "Team training and knowledge transfer empowering your in-house team to execute effectively.",
    "Algorithm update impact assessments helping you adapt quickly when Google changes the rules.",
  ],
  "web-design": [
    "SEO-first web design and development ensuring your site is built to rank from day one.",
    "Mobile-responsive design optimization providing an excellent experience on every device.",
    "Conversion-focused layout and UX design guiding visitors toward your business goals.",
    "Fast-loading, performance-optimized builds meeting Core Web Vitals standards.",
    "On-page SEO built into the design process so structure, headings, and content are optimized.",
    "Ongoing maintenance and SEO monitoring keeping your site secure, fast, and ranking well.",
  ],
  "google-seo": [
    "Google algorithm update monitoring and rapid adaptation protecting your rankings from volatility.",
    "Google Search Console optimization ensuring proper indexation and identifying crawl issues.",
    "Google Business Profile management for enhanced local visibility and customer engagement.",
    "Core Web Vitals and page experience optimization meeting Google's performance standards.",
    "Google Discover and featured snippet targeting expanding your visibility beyond traditional results.",
    "Google Ads and organic search synergy creating a unified strategy across paid and organic channels.",
  ],
  "freelance": [
    "Flexible engagement models and pricing that scale with your needs and budget.",
    "Direct communication with your SEO specialist for faster decisions and clearer collaboration.",
    "Personalized strategy and attention without the dilution of large agency account management.",
    "Quick turnaround and agile execution adapting to market changes without bureaucratic delays.",
    "Freelance SEO expert matching connecting you with professionals who know your industry.",
    "No long-term contract requirements so you stay because of results, not obligations.",
  ],
  "small-business": [
    "Budget-friendly SEO packages designed for small business needs and growth trajectories.",
    "Local SEO to dominate your service area and attract customers searching nearby.",
    "Quick-win optimization strategies delivering early results that build momentum and confidence.",
    "Scalable plans that grow with your business ensuring your SEO investment keeps pace.",
    "Transparent pricing with no hidden fees so you know exactly what you're paying for.",
    "ROI-focused keyword targeting concentrating your budget on terms that drive revenue.",
  ],
  "virtual-assistant": [
    "SEO task management and execution handling the day-to-day work that keeps your strategy on track.",
    "Content optimization and publishing ensuring every page follows SEO best practices.",
    "Rank tracking and performance reporting delivering clear metrics on your SEO progress.",
    "Link building outreach and monitoring growing your authority with quality backlinks.",
    "Social media SEO coordination amplifying your content and driving engagement signals.",
    "Administrative SEO support managing the details so your strategy runs smoothly.",
  ],
};

/**
 * Transform a Service object into a unified SEOPageConfig.
 */
export function serviceToPageConfig(service: Service): SEOPageConfig {
  const featureDescriptions = SERVICE_FEATURE_DESCRIPTIONS[service.slug];

  // Generate contextual FAQs for the service
  const serviceFaqs = generateServiceFaqs(service);

  return {
    pageType: "service",
    metaTitle: service.title,
    metaDescription: service.description,
    canonicalUrl: `https://seoexpertpro.com/seo-services/${service.slug}`,
    keywords: service.csvGroups,

    h1: service.title,
    heroSubtitle: service.heroSubtitle,
    heroDescription: service.description,
    breadcrumbs: [
      { label: "Services", href: "/seo-services" },
      { label: service.shortTitle },
    ],

    overview: {
      title: `About Our ${service.shortTitle}`,
      body: service.description,
      extendedBody: `Our team of experienced professionals brings deep expertise in ${service.shortTitle.toLowerCase()}, backed by data-driven strategies and a proven track record of delivering measurable results for businesses across 24+ global markets. We combine technical excellence with creative problem-solving to develop customized strategies that align with your unique business objectives and competitive landscape.`,
      stats: [
        { label: "Keywords Tracked", value: `${service.keywordCount}+` },
        { label: "Service Groups", value: `${service.csvGroups.length}` },
        { label: "Global Markets", value: "24+" },
        { label: "Avg. Traffic Growth", value: "150%" },
      ],
    },

    features: {
      sectionTitle: "What's Included",
      sectionSubtitle: service.shortTitle,
      items: service.features.map((f, i) => ({
        icon: service.icon,
        title: f,
        description: featureDescriptions?.[i] ?? `Professional ${f.toLowerCase()} delivered by our expert team with a focus on measurable results and long-term growth.`,
      })),
    },

    faq: serviceFaqs.length > 0 ? { items: serviceFaqs } : undefined,

    relatedLinks: {
      showServices: true,
      currentServiceSlug: service.slug,
      showLocations: true,
    },

    cta: {
      title: `Ready to Improve Your ${service.shortTitle.toLowerCase()}?`,
      description: "Contact us for a free consultation and personalized strategy tailored to your business goals.",
      buttonText: "Get Free Consultation",
      buttonHref: "/contact",
    },
  };
}

// ── Location → SEOPageConfig ──

/**
 * Transform a Location object into a unified SEOPageConfig.
 */
export function locationToPageConfig(location: Location): SEOPageConfig {
  // Get top services available in this location
  const locationServices = services.slice(0, 6).map((s) => ({
    slug: s.slug,
    title: s.shortTitle,
    description: s.description,
  }));

  // Generate contextual FAQs for the location
  const locationFaqs = generateLocationFaqs(location);

  return {
    pageType: "location",
    metaTitle: `SEO Services in ${location.name}`,
    metaDescription: location.description,
    canonicalUrl: `https://seoexpertpro.com/locations/${location.slug}`,
    keywords: [
      `seo ${location.name.toLowerCase()}`,
      `seo expert ${location.name.toLowerCase()}`,
      `seo services ${location.name.toLowerCase()}`,
      `seo company ${location.name.toLowerCase()}`,
    ],

    h1: `SEO Services in ${location.name}`,
    heroSubtitle: `Expert Search Engine Optimization for Businesses in ${location.country}`,
    heroDescription: location.description,
    breadcrumbs: [
      { label: "Locations", href: "/locations" },
      { label: location.name },
    ],

    overview: {
      title: `About Our ${location.name} SEO Services`,
      body: location.description,
      extendedBody: `Whether you're a startup looking to establish your online presence or an established enterprise seeking to dominate search results in ${location.name}, our localized SEO strategies are tailored to the unique characteristics of the ${location.region} market. We understand the regional search behavior, competition levels, and cultural nuances that impact your visibility in ${location.country}.`,
      stats: [
        { label: "Cities Served", value: `${location.cities.length}+` },
        { label: "Keywords Tracked", value: `${location.keywordCount}+` },
        { label: "Region", value: location.region },
        { label: "Country", value: location.country },
      ],
    },

    badges: location.cities.length > 0
      ? {
          sectionTitle: `Cities We Serve in ${location.name}`,
          sectionDescription: `Our SEO experts are available across ${location.cities.length}+ cities in the region`,
          items: location.cities,
        }
      : undefined,

    serviceLinks: {
      sectionTitle: `Services Available in ${location.name}`,
      items: locationServices,
    },

    faq: locationFaqs.length > 0 ? { items: locationFaqs } : undefined,

    relatedLinks: {
      showServices: false,
      showLocations: true,
    },

    cta: {
      title: `Ready to Grow Your Business in ${location.name}?`,
      description: "Get a free SEO audit and personalized strategy for your local market.",
      buttonText: "Get Free Audit",
      buttonHref: "/seo-audit",
    },
  };
}

// ── HirePage → SEOPageConfig ──

const HIRE_PROCESS_STEPS: { title: string; description: string }[] = [
  {
    title: "Tell Us Your Needs",
    description: "Share your project requirements, timeline, and budget with our team so we can understand your exact SEO goals and challenges.",
  },
  {
    title: "Get Matched",
    description: "We'll match you with the perfect SEO professional based on your requirements, industry, and desired engagement model.",
  },
  {
    title: "Start Growing",
    description: "Your SEO professional gets to work driving measurable results for your business with transparent reporting from day one.",
  },
];

/**
 * Transform a HirePage object into a unified SEOPageConfig.
 */
export function hirePageToPageConfig(hirePage: HirePage): SEOPageConfig {
  // Generate contextual FAQs for hire pages
  const hireFaqs = generateHireFaqs(hirePage);

  return {
    pageType: "hire",
    metaTitle: hirePage.title,
    metaDescription: hirePage.description,
    canonicalUrl: `https://seoexpertpro.com/hire/${hirePage.slug}`,
    keywords: hirePage.csvGroups,

    h1: hirePage.title,
    heroSubtitle: hirePage.heroSubtitle,
    heroDescription: hirePage.description,
    breadcrumbs: [
      { label: "Hire", href: "/hire" },
      { label: hirePage.title },
    ],

    overview: {
      title: `Why ${hirePage.title}?`,
      body: hirePage.description,
      extendedBody: `With ${hirePage.keywordCount}+ relevant keywords across ${hirePage.csvGroups.length} keyword groups, our hiring platform ensures maximum visibility for your needs. Every professional in our network has been vetted for expertise, communication skills, and a track record of delivering measurable SEO results for businesses of all sizes.`,
      stats: [
        { label: "Keywords Covered", value: `${hirePage.keywordCount}+` },
        { label: "Keyword Groups", value: `${hirePage.csvGroups.length}` },
        { label: "Engagement Models", value: `${hirePage.engagementTypes.length}` },
        { label: "Global Markets", value: "24+" },
      ],
    },

    badges: {
      sectionTitle: "Engagement Models",
      sectionDescription: "Flexible hiring options to match your project scope and budget",
      items: hirePage.engagementTypes,
    },

    process: {
      sectionTitle: "How It Works",
      steps: HIRE_PROCESS_STEPS,
    },

    faq: hireFaqs.length > 0 ? { items: hireFaqs } : undefined,

    relatedLinks: {
      showServices: true,
      showLocations: false,
    },

    cta: {
      title: `Ready to ${hirePage.title.toLowerCase()}?`,
      description: "Contact us today and we'll match you with the right professional for your needs.",
      buttonText: "Get Started",
      buttonHref: "/contact",
    },
  };
}

// ── FAQ Generators ──
// Each page type generates contextual, non-spammy FAQs that are
// relevant to the specific page topic.

function generateServiceFaqs(service: Service): { question: string; answer: string }[] {
  // Start with relevant category FAQs from the shared data
  const relevantFaqs = faqItems.filter(
    (faq) =>
      faq.category === "Services" ||
      faq.category === "General" ||
      faq.category === "Hiring"
  );

  // Add service-specific questions
  const specificFaqs: { question: string; answer: string }[] = [
    {
      question: `What makes your ${service.shortTitle.toLowerCase()} different from other providers?`,
      answer: `Our ${service.shortTitle.toLowerCase()} stands out through our data-driven approach, transparent reporting, and focus on measurable ROI. Unlike providers who rely on generic strategies, we develop customized plans based on thorough analysis of your market, competitors, and business goals. Every recommendation is backed by data, and you receive detailed monthly reports showing exactly how your investment is performing.`,
    },
    {
      question: `How long does it take to see results from ${service.shortTitle.toLowerCase()}?`,
      answer: `Most clients begin seeing measurable improvements within the first 3 months of ${service.shortTitle.toLowerCase()}, with significant results typically appearing between 6-12 months. The timeline depends on factors like your starting position, industry competitiveness, and the scope of work. We set clear milestones and provide regular progress updates so you can track improvements from day one.`,
    },
    {
      question: `How much do ${service.shortTitle.toLowerCase()} cost?`,
      answer: `Pricing for ${service.shortTitle.toLowerCase()} varies based on the scope of work, competitiveness of your market, and your specific goals. We offer flexible packages starting from small business-friendly rates up to enterprise-level engagements. During our free consultation, we'll assess your needs and provide a transparent quote with no hidden fees.`,
    },
  ];

  return [...specificFaqs, ...relevantFaqs.map(({ question, answer }) => ({ question, answer }))].slice(0, 8);
}

function generateLocationFaqs(location: Location): { question: string; answer: string }[] {
  const specificFaqs: { question: string; answer: string }[] = [
    {
      question: `Why do I need SEO services specifically for ${location.name}?`,
      answer: `${location.name} has a unique search landscape with local competitors, regional search behaviors, and market-specific opportunities. Generic SEO strategies often miss the nuances of the ${location.region} market. Our ${location.name} SEO services are tailored to the local search ecosystem, including region-specific keyword targeting, local citation building, and strategies that account for the competitive dynamics in ${location.country}.`,
    },
    {
      question: `Do you serve businesses outside of ${location.cities?.[0] ?? location.name}?`,
      answer: `Absolutely. While we have a strong presence in ${location.cities?.[0] ?? location.name}, our ${location.name} SEO services cover ${location.cities?.length ?? 0}+ cities across the region, including ${location.cities?.slice(0, 3).join(", ") ?? "major metropolitan areas"}. Whether your business is in a major city or a smaller town, we develop location-specific strategies to help you reach your local audience effectively.`,
    },
    {
      question: `How do you approach local SEO for ${location.name} businesses?`,
      answer: `Our approach to ${location.name} local SEO starts with a comprehensive audit of your current online presence, followed by Google Business Profile optimization, local citation building across ${location.country}-specific directories, review management, and locally-targeted content creation. We also analyze your local competitors to identify gaps and opportunities specific to the ${location.name} market.`,
    },
    {
      question: `What results can I expect from ${location.name} SEO services?`,
      answer: `Results vary based on your starting position and market competitiveness, but our ${location.name} clients typically see significant improvements in local search rankings within 3-6 months. This includes increased visibility in Google's local pack, higher organic traffic from ${location.country}-based searches, more qualified leads, and improved conversion rates. We provide detailed monthly reports so you can track every metric.`,
    },
  ];

  const relevantFaqs = faqItems.filter(
    (faq) => faq.category === "Services" || faq.category === "General"
  );

  return [...specificFaqs, ...relevantFaqs.map(({ question, answer }) => ({ question, answer }))].slice(0, 8);
}

function generateHireFaqs(hirePage: HirePage): { question: string; answer: string }[] {
  const specificFaqs: { question: string; answer: string }[] = [
    {
      question: `What should I look for when I ${hirePage.title.toLowerCase()}?`,
      answer: `When looking to ${hirePage.title.toLowerCase()}, prioritize proven results over promises. Look for professionals with verifiable case studies, transparent methodologies, clear communication skills, and experience in your industry. Avoid anyone guaranteeing specific rankings — legitimate SEO professionals set realistic expectations based on data. Also consider their familiarity with your market and whether their engagement model fits your workflow.`,
    },
    {
      question: `What engagement models are available when I ${hirePage.title.toLowerCase()}?`,
      answer: `We offer ${hirePage.engagementTypes.length} flexible engagement models: ${hirePage.engagementTypes.join(", ")}. Each model is designed to fit different project scopes and budget levels. Whether you need ongoing support, a one-time project, or advisory services, we can match you with the right professional under the arrangement that works best for your business.`,
    },
    {
      question: `How quickly can I ${hirePage.title.toLowerCase()} and get started?`,
      answer: `The process is designed to be efficient. After your initial consultation, we can typically match you with a qualified professional within 3-5 business days. Urgent requests can often be accommodated faster. Once matched, your SEO professional will conduct an onboarding review and begin executing your strategy within the first week.`,
    },
    {
      question: `How much does it cost to ${hirePage.title.toLowerCase()}?`,
      answer: `Costs depend on the engagement model, scope of work, and experience level required. ${hirePage.engagementTypes.includes("Project-based") ? "Project-based engagements typically have a defined scope and fixed price." : ""} ${hirePage.engagementTypes.includes("Monthly Retainer") ? "Monthly retainers provide ongoing support at a predictable rate." : ""} During our free consultation, we'll discuss your needs and provide transparent pricing with no hidden fees.`,
    },
  ];

  const relevantFaqs = faqItems.filter(
    (faq) => faq.category === "Hiring" || faq.category === "General"
  );

  return [...specificFaqs, ...relevantFaqs.map(({ question, answer }) => ({ question, answer }))].slice(0, 8);
}

// ── Metadata Generation from Config ──

/**
 * Generate Next.js Metadata from an SEOPageConfig.
 * This replaces the need for separate generate*Metadata functions
 * in each page file.
 */
export function generateConfigMetadata(config: SEOPageConfig): Metadata {
  return {
    title: config.metaTitle,
    description: config.metaDescription,
    keywords: config.keywords,
    alternates: { canonical: config.canonicalUrl },
    openGraph: {
      title: config.metaTitle,
      description: config.metaDescription,
      url: config.canonicalUrl,
      siteName: "SEO Expert Pro",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: config.metaTitle,
      description: config.metaDescription,
    },
  };
}
