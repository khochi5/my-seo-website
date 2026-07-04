import type { HirePage } from "@/lib/types";

export const hirePages: HirePage[] = [
  {
    slug: "seo-expert",
    title: "Hire SEO Expert",
    description:
      "Find and hire the perfect SEO expert for your business. Our vetted SEO professionals bring years of experience, proven results, and data-driven strategies to elevate your search rankings and organic traffic.",
    heroSubtitle:
      "Connect with Top SEO Experts Ready to Transform Your Online Presence",
    csvGroups: [
      "hire expert",
      "expert hire",
      "dedicated expert",
      "find expert",
    ],
    keywordCount: 18,
    engagementTypes: ["Full-time", "Part-time", "Contract", "Project-based", "Retainer"],
    icon: "UserCheck",
  },
  {
    slug: "seo-company",
    title: "Hire SEO Company",
    description:
      "Partner with a professional SEO company that delivers measurable results. Our recommended SEO agencies offer full-service optimization with dedicated teams, comprehensive strategies, and transparent reporting.",
    heroSubtitle:
      "Find the Right SEO Agency to Scale Your Business to New Heights",
    csvGroups: [
      "hire company",
      "hiring company",
    ],
    keywordCount: 11,
    engagementTypes: ["Monthly Retainer", "Project-based", "Performance-based", "Custom Package"],
    icon: "Building",
  },
  {
    slug: "seo-specialist",
    title: "Hire SEO Specialist",
    description:
      "Hire a dedicated SEO specialist with deep expertise in your industry. Our specialists focus on the specific tactics and strategies that drive results for your niche, from technical optimization to content strategy.",
    heroSubtitle:
      "Specialized SEO Talent for Targeted, High-Impact Results",
    csvGroups: [
      "hire specialist",
    ],
    keywordCount: 4,
    engagementTypes: ["Full-time", "Part-time", "Contract", "Freelance"],
    icon: "Target",
  },
  {
    slug: "freelance-seo",
    title: "Hire Freelance SEO",
    description:
      "Hire a skilled freelance SEO professional for flexible, cost-effective optimization. Our freelance SEO experts deliver agency-quality results with personalized attention and adaptable engagement models.",
    heroSubtitle:
      "Freelance SEO Talent — Flexible, Affordable, and Effective",
    csvGroups: [
      "hire freelance",
    ],
    keywordCount: 3,
    engagementTypes: ["Project-based", "Hourly", "Monthly Retainer", "Freelance Contract"],
    icon: "Briefcase",
  },
  {
    slug: "local-seo-expert",
    title: "Hire Local SEO Expert",
    description:
      "Hire a local SEO expert who knows your market inside and out. Our local SEO professionals specialize in Google Business Profile optimization, local citations, and strategies that put your business on the map.",
    heroSubtitle:
      "Local SEO Experts Who Know How to Get Your Business Found Nearby",
    csvGroups: [
      "hire local",
    ],
    keywordCount: 4,
    engagementTypes: ["Full-time", "Part-time", "Project-based", "Monthly Retainer"],
    icon: "MapPin",
  },
  {
    slug: "seo-consultant",
    title: "Hire SEO Consultant",
    description:
      "Engage an experienced SEO consultant for strategic guidance and expert recommendations. Our consultants provide unbiased audits, actionable roadmaps, and ongoing advisory to steer your SEO in the right direction.",
    heroSubtitle:
      "Strategic SEO Advisory from Seasoned Industry Consultants",
    csvGroups: [
      "hire consultante",
    ],
    keywordCount: 3,
    engagementTypes: ["Hourly Consulting", "Project-based Audit", "Monthly Advisory", "Retainer"],
    icon: "MessageCircle",
  },
  {
    slug: "seo-copywriter",
    title: "Hire SEO Copywriter",
    description:
      "Hire a professional SEO copywriter who crafts content that ranks and converts. Our SEO copywriters combine persuasive writing with keyword optimization to create content that satisfies both search engines and readers.",
    heroSubtitle:
      "Copy That Ranks, Engages, and Converts — Written by SEO Professionals",
    csvGroups: [
      "hire copywriter",
    ],
    keywordCount: 4,
    engagementTypes: ["Per Project", "Per Word", "Monthly Retainer", "Contract"],
    icon: "PenTool",
  },
  {
    slug: "top-seo-experts",
    title: "Top SEO Experts",
    description:
      "Discover and engage the world's top SEO experts for your business. Our curated network includes award-winning professionals with track records of driving exceptional organic growth across industries.",
    heroSubtitle:
      "The World's Best SEO Talent — Curated, Verified, and Ready to Deliver",
    csvGroups: [
      "top expert",
      "top experts",
    ],
    keywordCount: 10,
    engagementTypes: ["Advisory Board", "Strategic Partnership", "Project-based", "Retainer"],
    icon: "Award",
  },
];

export function getHirePageBySlug(slug: string): HirePage | undefined {
  return hirePages.find((h) => h.slug === slug);
}
