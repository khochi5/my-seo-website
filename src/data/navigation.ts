import type { NavItem } from "@/lib/types";

export const mainNav: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Services",
    href: "/seo-services",
    children: [
      { label: "All SEO Services", href: "/seo-services" },
      { label: "Local SEO", href: "/seo-services/local-seo" },
      { label: "SEO Content Writing", href: "/seo-services/content-writing" },
      { label: "Digital Marketing SEO", href: "/seo-services/digital-marketing" },
      { label: "Technical SEO", href: "/seo-services/technical-seo" },
      { label: "WordPress SEO", href: "/seo-services/wordpress-seo" },
      { label: "Shopify SEO", href: "/seo-services/shopify-seo" },
      { label: "E-Commerce SEO", href: "/seo-services/ecommerce-seo" },
      { label: "SEO Consulting", href: "/seo-services/consulting" },
      { label: "Web Design & SEO", href: "/seo-services/web-design" },
      { label: "Google SEO", href: "/seo-services/google-seo" },
      { label: "Freelance SEO", href: "/seo-services/freelance" },
      { label: "Small Business SEO", href: "/seo-services/small-business" },
      { label: "SEO Virtual Assistant", href: "/seo-services/virtual-assistant" },
    ],
  },
  {
    label: "Locations",
    href: "/locations",
    children: [
      { label: "All Locations", href: "/locations" },
      { label: "Sri Lanka", href: "/locations/sri-lanka" },
      { label: "India", href: "/locations/india" },
      { label: "Philippines", href: "/locations/philippines" },
      { label: "Pakistan", href: "/locations/pakistan" },
      { label: "United Kingdom", href: "/locations/uk" },
      { label: "London", href: "/locations/london" },
      { label: "United States", href: "/locations/usa" },
      { label: "San Jose, CA", href: "/locations/san-jose-ca" },
      { label: "Los Angeles", href: "/locations/los-angeles" },
      { label: "Dubai", href: "/locations/dubai" },
      { label: "South Africa", href: "/locations/south-africa" },
    ],
  },
  {
    label: "Hire",
    href: "/hire",
    children: [
      { label: "All Hire Options", href: "/hire" },
      { label: "Hire SEO Expert", href: "/hire/seo-expert" },
      { label: "Hire SEO Company", href: "/hire/seo-company" },
      { label: "Hire SEO Specialist", href: "/hire/seo-specialist" },
      { label: "Hire Freelance SEO", href: "/hire/freelance-seo" },
      { label: "Hire Local SEO Expert", href: "/hire/local-seo-expert" },
      { label: "Hire SEO Consultant", href: "/hire/seo-consultant" },
      { label: "Hire SEO Copywriter", href: "/hire/seo-copywriter" },
      { label: "Top SEO Experts", href: "/hire/top-seo-experts" },
    ],
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "Case Studies",
    href: "/case-studies",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export const footerNav: { label: string; items: NavItem[] }[] = [
  {
    label: "Services",
    items: [
      { label: "SEO Services", href: "/seo-services" },
      { label: "Local SEO", href: "/seo-services/local-seo" },
      { label: "Content Writing", href: "/seo-services/content-writing" },
      { label: "Digital Marketing", href: "/seo-services/digital-marketing" },
      { label: "Technical SEO", href: "/seo-services/technical-seo" },
      { label: "WordPress SEO", href: "/seo-services/wordpress-seo" },
      { label: "Shopify SEO", href: "/seo-services/shopify-seo" },
      { label: "E-Commerce SEO", href: "/seo-services/ecommerce-seo" },
    ],
  },
  {
    label: "Locations",
    items: [
      { label: "Sri Lanka", href: "/locations/sri-lanka" },
      { label: "India", href: "/locations/india" },
      { label: "Philippines", href: "/locations/philippines" },
      { label: "United Kingdom", href: "/locations/uk" },
      { label: "London", href: "/locations/london" },
      { label: "United States", href: "/locations/usa" },
      { label: "San Jose, CA", href: "/locations/san-jose-ca" },
      { label: "Dubai", href: "/locations/dubai" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
      { label: "Hire SEO Expert", href: "/hire/seo-expert" },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Free SEO Audit", href: "/seo-audit" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    label: "Legal",
    items: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
    ],
  },
];
