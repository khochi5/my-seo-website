import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { HireCard } from "@/components/cards/hire-card";
import { CtaSection } from "@/components/sections/cta-section";
import { Container } from "@/components/layout/container";
import { hirePages } from "@/lib/data";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Hire SEO Professionals",
  description:
    "Hire SEO experts, specialists, consultants, and copywriters. Flexible engagement models for every business need and budget.",
  keywords: [
    "hire SEO expert",
    "hire SEO specialist",
    "hire SEO consultant",
    "hire SEO company",
    "freelance SEO",
  ],
  alternates: { canonical: "https://seoexpertpro.com/hire" },
  openGraph: {
    title: "Hire SEO Professionals",
    description: "Hire SEO experts, specialists, consultants, and copywriters. Flexible engagement models for every business need and budget.",
    url: "https://seoexpertpro.com/hire",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire SEO Professionals",
    description: "Hire SEO experts, specialists, consultants, and copywriters. Flexible engagement models for every business need and budget.",
  },
};

export default function HireHubPage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "Hire SEO Professionals",
      description: "Hire SEO experts, specialists, consultants, and copywriters. Flexible engagement models for every business need and budget.",
      url: "/hire",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Hire" },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <PageHero
        title="Hire SEO Professionals"
        subtitle="Expert SEO Talent with Flexible Engagement Models"
        description="Whether you need a dedicated expert, a full agency, or a freelance specialist, we have the right SEO professional for your business."
        breadcrumbs={[{ label: "Hire" }]}
        variant="gradient"
      />

      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hirePages.map((hire) => (
              <HireCard key={hire.slug} hirePage={hire} />
            ))}
          </div>
        </Container>
      </section>

      <CtaSection
        title="Need Help Choosing?"
        description="Tell us about your project and we'll match you with the right SEO professional."
        ctaText="Get Matched"
        ctaHref="/contact"
      />
    </>
  );
}
