import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { CaseStudyCard } from "@/components/cards/case-study-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/layout/container";
import type { CaseStudy } from "@/lib/types";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real results from real clients. Explore our SEO case studies and see how we've helped businesses grow their organic traffic and revenue.",
  keywords: ["SEO case studies", "SEO results", "organic traffic growth", "SEO success stories", "SEO ROI"],
  alternates: { canonical: "https://seoexpertpro.com/case-studies" },
  openGraph: {
    title: "Case Studies",
    description: "Real results from real clients. Explore our SEO case studies and see how we've helped businesses grow their organic traffic and revenue.",
    url: "https://seoexpertpro.com/case-studies",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies",
    description: "Real results from real clients. Explore our SEO case studies and see how we've helped businesses grow their organic traffic and revenue.",
  },
};

const caseStudies: CaseStudy[] = [
  {
    slug: "ecommerce-growth",
    title: "E-Commerce Store: 312% Organic Traffic Growth",
    client: "Online Retailer",
    industry: "E-Commerce",
    results: [
      { metric: "Organic Traffic", value: "+312%" },
      { metric: "Revenue from SEO", value: "+$2.4M" },
      { metric: "Keyword Rankings", value: "150+ Top 10" },
      { metric: "Conversion Rate", value: "+45%" },
    ],
  },
  {
    slug: "saas-lead-gen",
    title: "SaaS Platform: Lead Generation Through SEO",
    client: "B2B SaaS Company",
    industry: "Technology",
    results: [
      { metric: "Qualified Leads", value: "+240%" },
      { metric: "Organic Sessions", value: "+185%" },
      { metric: "Cost per Lead", value: "-67%" },
      { metric: "Demo Requests", value: "+320%" },
    ],
  },
  {
    slug: "local-business-domination",
    title: "Local Business: Dominating Local Search",
    client: "Multi-Location Service Business",
    industry: "Home Services",
    results: [
      { metric: "Local Pack", value: "+450%" },
      { metric: "Phone Calls", value: "+180%" },
      { metric: "Store Visits", value: "+95%" },
      { metric: "GMB Views", value: "+280%" },
    ],
  },
  {
    slug: "healthcare-authority",
    title: "Healthcare: Building Topical Authority",
    client: "Healthcare Network",
    industry: "Healthcare",
    results: [
      { metric: "Domain Authority", value: "+35 pts" },
      { metric: "Featured Snippets", value: "40+ won" },
      { metric: "Patient Inquiries", value: "+210%" },
      { metric: "Page 1 Keywords", value: "200+" },
    ],
  },
  {
    slug: "startup-scalable-seo",
    title: "Startup: Scalable SEO from Zero to 100K",
    client: "FinTech Startup",
    industry: "Finance",
    results: [
      { metric: "Monthly Visitors", value: "0→100K" },
      { metric: "Content Rankings", value: "500+ p1" },
      { metric: "ARR Attribution", value: "$1.8M" },
      { metric: "Backlinks Earned", value: "2,400+" },
    ],
  },
  {
    slug: "international-expansion",
    title: "International Expansion: 5 New Markets",
    client: "Global DTC Brand",
    industry: "Consumer Goods",
    results: [
      { metric: "New Markets", value: "5 launched" },
      { metric: "Intl. Traffic", value: "+520%" },
      { metric: "Global Revenue", value: "+$3.1M" },
      { metric: "HREF Lang Pages", value: "450+" },
    ],
  },
];

export default function CaseStudiesPage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "Case Studies",
      description: "Real results from real clients. Explore our SEO case studies and see how we've helped businesses grow their organic traffic and revenue.",
      url: "/case-studies",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Case Studies" },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      {/* ── Hero ── */}
      <PageHero
        title="Case Studies"
        subtitle="Real Results from Real Clients"
        description="See how our SEO strategies have driven measurable growth for businesses across industries and markets. Every number is verified and every story is real."
        breadcrumbs={[{ label: "Case Studies" }]}
        variant="gradient"
      />

      {/* ── Results Summary ── */}
      <section className="py-10 border-b bg-brand-gradient">
        <Container>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { value: "500+", label: "Clients Served" },
              { value: "312%", label: "Avg. Traffic Growth" },
              { value: "$50M+", label: "Revenue Generated" },
              { value: "98%", label: "Client Retention" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Case Studies Grid ── */}
      <section className="section-padding">
        <Container>
          <SectionHeading
            subtitle="Success Stories"
            title="See How We've Helped Businesses Grow"
            description="Each case study represents a unique challenge, a tailored strategy, and measurable results that transformed our clients' online presence."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.slug} caseStudy={study} />
            ))}
          </div>
        </Container>
      </section>

      {/* ── Industries ── */}
      <section className="section-padding bg-muted/30">
        <Container>
          <SectionHeading
            subtitle="Industry Expertise"
            title="SEO Strategies Tailored to Your Industry"
            description="We understand that every industry has unique search behaviors, competition levels, and content opportunities. Our strategies are never one-size-fits-all."
            align="center"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              "E-Commerce",
              "SaaS & Tech",
              "Healthcare",
              "Finance",
              "Home Services",
              "Consumer Goods",
            ].map((industry) => (
              <div
                key={industry}
                className="rounded-xl border bg-card p-4 text-center card-hover"
              >
                <p className="text-sm font-medium">{industry}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <CtaSection
        title="Want Results Like These?"
        description="Let's discuss how our proven SEO strategies can drive measurable growth for your business. No obligations — just a conversation about what's possible."
        ctaText="Get a Free Consultation"
        ctaHref="/contact"
        variant="full-width"
      />
    </>
  );
}
