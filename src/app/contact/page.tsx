import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { ContactForm } from "@/components/forms/contact-form";
import { AuditForm } from "@/components/forms/audit-form";
import { Container } from "@/components/layout/container";
import { Mail, Clock, Globe, Phone, MapPin } from "lucide-react";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with our SEO team. Reach out for a free consultation, quote, or any questions about our services.",
  keywords: ["contact SEO Expert Pro", "SEO consultation", "SEO quote", "SEO services inquiry", "free SEO audit request"],
  alternates: { canonical: "https://seoexpertpro.com/contact" },
  openGraph: {
    title: "Contact Us",
    description: "Get in touch with our SEO team. Reach out for a free consultation, quote, or any questions about our services.",
    url: "https://seoexpertpro.com/contact",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us",
    description: "Get in touch with our SEO team. Reach out for a free consultation, quote, or any questions about our services.",
  },
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@seoexpertpro.com",
    description: "We respond within 24 hours on business days",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (888) 555-0123",
    description: "Mon–Fri, 9 AM – 6 PM (multiple time zones)",
  },
  {
    icon: Globe,
    label: "Global Offices",
    value: "24+ locations worldwide",
    description: "Teams across North America, Europe, Asia & Middle East",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Under 24 hours",
    description: "Most inquiries answered the same business day",
  },
];

export default function ContactPage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "Contact Us",
      description: "Get in touch with our SEO team. Reach out for a free consultation, quote, or any questions about our services.",
      url: "/contact",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Contact" },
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
        title="Contact Us"
        subtitle="Get in Touch"
        description="Whether you need a comprehensive SEO strategy, help with a specific project, or just want to explore your options — our team is here to help."
        breadcrumbs={[{ label: "Contact" }]}
        variant="gradient"
      />

      {/* ── Contact Info Cards ── */}
      <section className="py-10 border-b bg-muted/30">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex gap-4 rounded-xl border bg-card p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">{item.label}</p>
                    <p className="text-sm font-semibold">{item.value}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Contact Form + Audit Form ── */}
      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-2">
                Send Us a Message
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Let&apos;s Talk About Your SEO Goals
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Tell us about your business, your challenges, and your goals. Our team
                will review your inquiry and get back to you with personalized
                recommendations within 24 hours.
              </p>
              <ContactForm />
            </div>

            {/* Free Audit Form */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-2">
                Free SEO Audit
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Get a Free SEO Audit of Your Website
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Want a quick assessment? Enter your website URL and email below.
                We&apos;ll analyze your site and send you a detailed audit report
                covering technical health, content quality, and keyword opportunities.
              </p>
              <AuditForm />

              {/* What's included */}
              <div className="mt-8 rounded-xl border bg-brand-gradient-subtle p-6">
                <h3 className="font-semibold text-sm mb-3">
                  What&apos;s Included in Your Free Audit:
                </h3>
                <ul className="space-y-2">
                  {[
                    "Technical SEO health score and critical issues",
                    "On-page optimization analysis and recommendations",
                    "Keyword gap analysis vs. top competitors",
                    "Content quality and structure assessment",
                    "Backlink profile overview and opportunities",
                    "Prioritized action plan for quick wins",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-600 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Global Locations ── */}
      <section className="section-padding bg-muted/30">
        <Container>
          <div className="text-center mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-2">
              Global Presence
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">
              SEO Expertise Across 7 Regions
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              With teams and expertise spanning 24+ locations worldwide, we understand the
              nuances of local and international search markets.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {[
              "North America",
              "Europe",
              "Asia Pacific",
              "South Asia",
              "Middle East",
              "Africa",
              "Central America",
            ].map((region) => (
              <div
                key={region}
                className="flex items-center justify-center gap-2 rounded-lg border bg-card p-3 text-center"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-600 shrink-0" />
                <span className="text-xs font-medium">{region}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <CtaSection
        title="Ready to Start Growing Your Organic Traffic?"
        description="Join 500+ businesses that have transformed their online presence with our expert SEO services."
        ctaText="View Our Services"
        ctaHref="/seo-services"
        variant="full-width"
      />
    </>
  );
}
