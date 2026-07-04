import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import {
  Card,
  CardContent,
  CardHeader,
  CardDescription,
} from "@/components/ui/card";
import { Container } from "@/components/layout/container";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "See what our clients say about our SEO services. Real testimonials from businesses that have grown with our expertise.",
  keywords: ["SEO testimonials", "SEO reviews", "client success stories", "SEO Expert Pro reviews", "SEO agency testimonials"],
  alternates: { canonical: "https://seoexpertpro.com/testimonials" },
  openGraph: {
    title: "Testimonials",
    description: "See what our clients say about our SEO services. Real testimonials from businesses that have grown with our expertise.",
    url: "https://seoexpertpro.com/testimonials",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Testimonials",
    description: "See what our clients say about our SEO services. Real testimonials from businesses that have grown with our expertise.",
  },
};

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO",
    company: "TechFlow Solutions",
    quote:
      "SEO Expert Pro transformed our online presence. Within 6 months, our organic traffic increased by 250% and we started ranking for keywords we never thought possible.",
    rating: 5,
  },
  {
    name: "Michael Rodriguez",
    role: "Marketing Director",
    company: "GreenLeaf E-Commerce",
    quote:
      "The team's expertise in e-commerce SEO is unmatched. Our product pages now rank on page 1, and sales from organic search have more than doubled.",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "Founder",
    company: "Urban Home Services",
    quote:
      "As a local business, we needed someone who understood local SEO. The results speak for themselves — we now appear in the top 3 of the local pack for all our key services.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "VP of Growth",
    company: "CloudSync SaaS",
    quote:
      "Their data-driven approach and transparent reporting made it easy to justify the investment. We've seen a 180% increase in qualified leads from organic search.",
    rating: 5,
  },
  {
    name: "Aisha Patel",
    role: "Owner",
    company: "Spice Route Restaurant Group",
    quote:
      "From Google Business Profile optimization to local citations, they covered everything. Our 5 locations now dominate local search results in our respective areas.",
    rating: 5,
  },
  {
    name: "James Thompson",
    role: "CMO",
    company: "FinanceHub",
    quote:
      "What sets SEO Expert Pro apart is their strategic thinking. They don't just optimize — they build a sustainable foundation for long-term organic growth.",
    rating: 5,
  },
];

export default function TestimonialsPage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "Testimonials",
      description: "See what our clients say about our SEO services. Real testimonials from businesses that have grown with our expertise.",
      url: "/testimonials",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Testimonials" },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <PageHero
        title="Client Testimonials"
        subtitle="Hear From Businesses That Have Grown With Us"
        description="Real words from real clients who have experienced measurable growth through our SEO expertise."
        breadcrumbs={[{ label: "Testimonials" }]}
        variant="subtle"
      />

      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-500">
                        &#9733;
                      </span>
                    ))}
                  </div>
                  <CardDescription className="text-base italic leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-sm">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection
        title="Ready to Join Our Success Stories?"
        description="Start your journey to better search rankings and more organic traffic."
        ctaText="Get a Free SEO Audit"
        ctaHref="/seo-audit"
      />
    </>
  );
}
