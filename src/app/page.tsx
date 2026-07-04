import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  FileSearch,
  Globe2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

import { services, locations, hirePages } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { HeroSection } from "@/components/sections/hero-section";
import { CtaSection } from "@/components/sections/cta-section";
import { ServiceCard } from "@/components/cards/service-card";
import { LocationCard } from "@/components/cards/location-card";
import { HireCard } from "@/components/cards/hire-card";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Professional SEO Services Worldwide",
  description:
    "Expert SEO services including local SEO, technical SEO, content writing, and consulting. Hire SEO experts for 24+ locations worldwide.",
  keywords: [
    "SEO expert",
    "SEO services",
    "local SEO",
    "technical SEO",
    "content writing",
    "SEO consulting",
    "hire SEO expert",
    "SEO company",
  ],
  alternates: { canonical: "https://seoexpertpro.com" },
  openGraph: {
    title: "Professional SEO Services Worldwide",
    description:
      "Expert SEO services including local SEO, technical SEO, content writing, and consulting. Hire SEO experts for 24+ locations worldwide.",
    url: "https://seoexpertpro.com",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional SEO Services Worldwide",
    description:
      "Expert SEO services including local SEO, technical SEO, content writing, and consulting. Hire SEO experts for 24+ locations worldwide.",
  },
};

const trustBadges = [
  {
    icon: ShieldCheck,
    title: "White-hat SEO",
    text: "Google-safe strategy",
  },
  {
    icon: TrendingUp,
    title: "Transparent reports",
    text: "Clear monthly growth tracking",
  },
  {
    icon: Globe2,
    title: "24+ markets",
    text: "Local and global SEO coverage",
  },
  {
    icon: Users,
    title: "Dedicated support",
    text: "One clear SEO action plan",
  },
];

const processHighlights = [
  "Technical audit and priority fixes",
  "Keyword mapping for service pages",
  "Content plan built for search intent",
  "Local SEO and conversion improvements",
];

const caseStudyHighlights = [
  {
    quote:
      "Improved technical health, fixed indexation issues, and created a clearer content structure for service pages.",
    author: "Technical SEO Cleanup",
    role: "Audit, fixes, and reporting",
    company: "Case study highlight",
  },
  {
    quote:
      "Built a location-focused SEO structure to help service pages target city and regional search demand more clearly.",
    author: "Local SEO Visibility",
    role: "Location pages and keyword mapping",
    company: "Case study highlight",
  },
  {
    quote:
      "Reworked page layouts, internal links, and calls-to-action so organic visitors could move faster from landing page to enquiry.",
    author: "Conversion-Focused SEO",
    role: "UX, content, and CTA improvements",
    company: "Case study highlight",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection
        title="Grow Your Business with Premium SEO Services"
        subtitle="Professional SEO Agency for Search Growth"
        description="We help businesses improve rankings, organic traffic, and qualified leads with technical SEO, local SEO, content strategy, and transparent reporting."
        ctaText="Get a Free SEO Audit"
        ctaHref="/seo-audit"
        ctaSecondaryText="Explore SEO Services"
        ctaSecondaryHref="/seo-services"
        backgroundStyle="gradient"
      />

      <section className="relative z-10 -mt-8 pb-10">
        <Container>
          <div className="grid gap-4 rounded-3xl border border-brand-100/80 bg-white/90 p-4 shadow-[0_22px_70px_rgba(79,70,229,0.12)] backdrop-blur md:grid-cols-2 lg:grid-cols-4">
            {trustBadges.map((badge) => {
              const Icon = badge.icon;

              return (
                <div
                  key={badge.title}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-950">{badge.title}</p>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">
                      {badge.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            subtitle="Our SEO Services"
            title="A Complete SEO System Built for Rankings and Leads"
            description="Choose focused SEO services for technical fixes, content growth, local visibility, and long-term organic lead generation."
            align="center"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button variant="outline" size="lg" asChild className="rounded-full">
              <Link href="/seo-services">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      <section className="section-padding relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.35),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(16,185,129,0.25),transparent_30%)]" />
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-brand-100">
                <Sparkles className="h-4 w-4 text-emerald-300" />
                SEO process that feels clear, not confusing
              </div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Get a practical roadmap before you spend months guessing.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-brand-100/80 sm:text-lg">
                We identify what is blocking rankings, which pages need content,
                and where your best lead opportunities are. Then we turn that
                into a focused execution plan.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {processHighlights.map((item, index) => (
                <div
                  key={item}
                  className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.09]"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-700">
                    {index === 0 && <FileSearch className="h-5 w-5" />}
                    {index === 1 && <Target className="h-5 w-5" />}
                    {index === 2 && <TrendingUp className="h-5 w-5" />}
                    {index === 3 && <TrendingUp className="h-5 w-5" />}
                  </div>
                  <p className="font-semibold leading-6 text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-brand-gradient-subtle">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <SectionHeading
              subtitle="Locations"
              title="SEO Services for Local and Global Markets"
              description="Target the right customers with location pages, local search optimization, and region-specific keyword strategy."
              align="left"
              className="mb-0"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl border border-brand-100 bg-white/80 p-5 shadow-sm">
                <p className="text-3xl font-bold text-brand-700">24+</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  location markets supported
                </p>
              </div>
              <div className="rounded-3xl border border-emerald-100 bg-white/80 p-5 shadow-sm">
                <p className="text-3xl font-bold text-emerald-600">7</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  regional SEO categories
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {locations.slice(0, 8).map((location) => (
              <LocationCard key={location.slug} location={location} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button variant="outline" size="lg" asChild className="rounded-full bg-white">
              <Link href="/locations">
                View All Locations
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-white">
        <Container>
          <SectionHeading
            subtitle="Hire SEO Talent"
            title="Flexible SEO Support for Every Stage of Growth"
            description="Hire an SEO expert for audits, ongoing campaigns, technical work, content planning, or local SEO execution."
            align="center"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hirePages.slice(0, 4).map((hire) => (
              <HireCard key={hire.slug} hirePage={hire} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button variant="outline" size="lg" asChild className="rounded-full">
              <Link href="/hire">
                View All Hire Options
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-slate-50">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm ring-1 ring-brand-100">
                <BadgeCheck className="h-4 w-4" />
                Trust without fake-looking reviews
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Case study highlights, not exaggerated testimonials.
              </h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg">
                Until you add verified client reviews, these neutral highlights
                explain the kind of SEO improvements your agency can deliver.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  "Clear audit findings",
                  "Practical ranking opportunities",
                  "Conversion-focused SEO execution",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {caseStudyHighlights.map((highlight) => (
                <TestimonialCard key={highlight.author} {...highlight} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaSection
        title="Ready to Improve Your Rankings?"
        description="Start with a free SEO audit. We will review your website, find the biggest ranking opportunities, and show you the next practical steps."
        ctaText="Start Your Free Audit"
        ctaHref="/seo-audit"
        variant="full-width"
      />
    </>
  );
}
