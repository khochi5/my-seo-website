// Service page data
export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  heroSubtitle: string;
  features: string[];
  csvGroups: string[];
  keywordCount: number;
  icon: string; // lucide icon name
}

// Location page data
export interface Location {
  slug: string;
  name: string;
  region: string;
  country: string;
  description: string;
  csvGroups: string[];
  keywordCount: number;
  cities: string[];
  coordinates: { lat: number; lng: number };
}

// Hire page data
export interface HirePage {
  slug: string;
  title: string;
  description: string;
  heroSubtitle: string;
  csvGroups: string[];
  keywordCount: number;
  engagementTypes: string[];
  icon: string;
}

// Navigation item
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// Blog category
export interface BlogCategory {
  slug: string;
  name: string;
  description: string;
  count: number;
}

// Blog post
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  dateISO: string; // ISO 8601 date for schema markup
  category: string;
  categorySlug: string;
  tags: string[];
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  image?: string;
  featured?: boolean;
  content: BlogContentBlock[];
}

// Blog content block — supports structured article content
export interface BlogContentBlock {
  type: "heading" | "paragraph" | "list" | "quote" | "tip" | "image";
  content: string;
  items?: string[]; // For list type
  level?: number; // For heading type (2-4)
  src?: string; // For image type
  alt?: string; // For image type
}

// Case study (for future use)
export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  results: { metric: string; value: string }[];
}

// FAQ item
export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

// Page metadata for SEO
export interface PageSEO {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  ogImage?: string;
}

// Keyword from CSV
export interface KeywordEntry {
  group: string;
  keyword: string;
}
