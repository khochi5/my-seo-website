import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaSection } from "@/components/sections/cta-section";
import { Container } from "@/components/layout/container";
import { faqItems } from "@/lib/data";
import { generateWebPageSchema, generateFaqSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about our SEO services, pricing, process, and results.",
  keywords: ["SEO FAQ", "SEO questions", "SEO services FAQ", "SEO pricing FAQ", "SEO process"],
  alternates: { canonical: "https://seoexpertpro.com/faq" },
  openGraph: {
    title: "FAQ",
    description: "Frequently asked questions about our SEO services, pricing, process, and results.",
    url: "https://seoexpertpro.com/faq",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ",
    description: "Frequently asked questions about our SEO services, pricing, process, and results.",
  },
};

export default function FAQPage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "FAQ",
      description: "Frequently asked questions about our SEO services, pricing, process, and results.",
      url: "/faq",
    }),
    generateFaqSchema(
      faqItems.map((item) => ({
        question: item.question,
        answer: item.answer,
      }))
    ),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "FAQ" },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Everything You Need to Know"
        description="Find answers to common questions about our SEO services, process, and what to expect when working with us."
        breadcrumbs={[{ label: "FAQ" }]}
        variant="subtle"
      />
      <section className="section-padding">
        <Container size="md">
          <FaqSection title="" items={faqItems} />
        </Container>
      </section>
      <CtaSection
        title="Still Have Questions?"
        description="Our team is happy to answer any questions about our SEO services and how we can help your business."
        ctaText="Contact Us"
        ctaHref="/contact"
      />
    </>
  );
}
