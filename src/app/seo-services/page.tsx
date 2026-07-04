import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/data";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { ServiceCard } from "@/components/cards/service-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "SEO Services",
  description:
    "Comprehensive SEO services including local SEO, technical SEO, content writing, WordPress SEO, Shopify SEO, and more.",
  keywords: [
    "SEO services",
    "local SEO",
    "technical SEO",
    "content writing",
    "WordPress SEO",
    "Shopify SEO",
    "e-commerce SEO",
    "SEO consulting",
  ],
  alternates: { canonical: "https://seoexpertpro.com/seo-services" },
  openGraph: {
    title: "SEO Services",
    description: "Comprehensive SEO services including local SEO, technical SEO, content writing, WordPress SEO, Shopify SEO, and more.",
    url: "https://seoexpertpro.com/seo-services",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Services",
    description: "Comprehensive SEO services including local SEO, technical SEO, content writing, WordPress SEO, Shopify SEO, and more.",
  },
};

const whyChooseUs = [
  {
    title: "Full-Service Expertise",
    description:
      "From technical audits to content creation, our team covers every aspect of SEO under one roof — no need to coordinate between multiple vendors.",
  },
  {
    title: "Data-Driven Strategies",
    description:
      "Every recommendation is backed by data. We use advanced analytics, competitor intelligence, and proprietary tools to inform our strategies.",
  },
  {
    title: "Proven Track Record",
    description:
      "Over 500 clients served with an average traffic growth of 312%. Our case studies speak for themselves with real, verifiable results.",
  },
  {
    title: "Dedicated Account Teams",
    description:
      "You get a dedicated account manager and a team of specialists who understand your business, industry, and goals inside out.",
  },
  {
    title: "Transparent Reporting",
    description:
      "Real-time dashboard access, weekly progress updates, and monthly strategic reviews. You always know exactly where your investment is going.",
  },
  {
    title: "Global + Local Knowledge",
    description:
      "With expertise across 24+ markets and 7 regions, we understand the nuances of both global enterprise SEO and hyper-local optimization.",
  },
];

export default function ServicesHubPage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "SEO Services",
      description: "Comprehensive SEO services including local SEO, technical SEO, content writing, WordPress SEO, Shopify SEO, and more.",
      url: "/seo-services",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Services" },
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
        title="Our SEO Services"
        subtitle="Comprehensive Search Optimization"
        description="From technical audits to content strategy, we offer a full spectrum of SEO services designed to improve your search visibility and drive organic growth."
        breadcrumbs={[
          { label: "Services", href: "/seo-services" },
        ]}
        variant="gradient"
      />

      {/* ── All Services Grid ── */}
      <section className="section-padding">
        <Container>
          <SectionHeading
            subtitle="What We Offer"
            title="14 Specialized SEO Service Categories"
            description="Each service is tailored to address specific aspects of search optimization. Choose the services that match your needs, or let us build a comprehensive strategy."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="section-padding bg-muted/30">
        <Container>
          <SectionHeading
            subtitle="Why SEO Expert Pro"
            title="What Sets Us Apart from Other SEO Agencies"
            description="We combine deep technical expertise with strategic thinking and transparent communication to deliver results that actually move your business forward."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, i) => (
              <div
                key={i}
                className="flex gap-4 rounded-xl border bg-card p-6 card-hover"
              >
                <CheckCircle2 className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-base mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Process Overview ── */}
      <section className="section-padding">
        <Container size="md">
          <SectionHeading
            subtitle="Our Process"
            title="How We Deliver Results"
            description="A proven four-step methodology refined over hundreds of successful SEO engagements."
            align="center"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                step: "1",
                title: "Audit & Analysis",
                desc: "Comprehensive technical, content, and competitive audit to identify opportunities and gaps in your current SEO performance.",
              },
              {
                step: "2",
                title: "Strategy Development",
                desc: "Custom SEO roadmap built around your business goals, competitive landscape, and budget with clear priorities and timelines.",
              },
              {
                step: "3",
                title: "Execution & Optimization",
                desc: "Hands-on implementation of on-page, technical, content, and off-page strategies with continuous monitoring and refinement.",
              },
              {
                step: "4",
                title: "Reporting & Growth",
                desc: "Transparent reporting, data-driven insights, and ongoing strategy evolution to sustain and accelerate your organic growth.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-xl border bg-card p-6 card-hover"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white font-bold text-sm mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-base mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <CtaSection
        title="Not Sure Which Service You Need?"
        description="Get a free consultation and we'll recommend the best strategy for your business. No obligations, just expert advice."
        ctaText="Get Free Consultation"
        ctaHref="/contact"
        variant="full-width"
      />
    </>
  );
}
