import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Shield, TrendingUp, Users, Globe, Award } from "lucide-react";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about our team of SEO professionals, our mission, and our track record of delivering results for businesses worldwide.",
  keywords: ["SEO company", "SEO team", "SEO agency about", "SEO professionals", "SEO Expert Pro team"],
  alternates: { canonical: "https://seoexpertpro.com/about" },
  openGraph: {
    title: "About Us",
    description: "Learn about our team of SEO professionals, our mission, and our track record of delivering results for businesses worldwide.",
    url: "https://seoexpertpro.com/about",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us",
    description: "Learn about our team of SEO professionals, our mission, and our track record of delivering results for businesses worldwide.",
  },
};

const values = [
  {
    icon: "Shield",
    title: "Transparency",
    description:
      "Clear reporting, honest communication, and no hidden tactics. You always know exactly what we're doing and why — with real-time dashboard access to every metric that matters.",
  },
  {
    icon: "Target",
    title: "Results-Driven",
    description:
      "Every strategy is measured against real business outcomes — organic traffic, qualified leads, and revenue. We don't chase vanity metrics; we focus on what moves the needle for your bottom line.",
  },
  {
    icon: "Award",
    title: "Ethical Practices",
    description:
      "We follow Google guidelines and use only white-hat techniques that deliver sustainable, long-term results. No shortcuts, no penalties, no risks to your brand's reputation.",
  },
  {
    icon: "TrendingUp",
    title: "Continuous Learning",
    description:
      "SEO evolves constantly and so do we. Our team stays at the forefront of algorithm changes, industry trends, and emerging strategies to keep your competitive edge sharp.",
  },
];

const stats = [
  { value: "24+", label: "Global Markets" },
  { value: "500+", label: "Clients Served" },
  { value: "98%", label: "Client Retention" },
  { value: "10+", label: "Years Experience" },
  { value: "312%", label: "Avg. Traffic Growth" },
  { value: "$50M+", label: "Revenue Generated" },
];

const teamMembers = [
  { name: "Alex Thompson", role: "Founder & Lead Strategist", initials: "AT" },
  { name: "Priya Sharma", role: "Head of Technical SEO", initials: "PS" },
  { name: "Marcus Chen", role: "Content Strategy Director", initials: "MC" },
  { name: "Emma Wilson", role: "Local SEO Specialist", initials: "EW" },
  { name: "David Kim", role: "E-Commerce SEO Lead", initials: "DK" },
  { name: "Fatima Al-Rashid", role: "International SEO Consultant", initials: "FA" },
];

const testimonials = [
  {
    quote:
      "Working with SEO Expert Pro has been a game-changer for our business. Their strategic approach and transparent communication set them apart from every other agency we've worked with.",
    author: "Rachel Foster",
    role: "CMO",
    company: "CloudScale Inc.",
    rating: 5,
  },
  {
    quote:
      "The team doesn't just deliver rankings — they deliver real business results. Our organic revenue has grown by 280% since we started working together 18 months ago.",
    author: "Michael Park",
    role: "Founder",
    company: "Urban Living Co.",
    rating: 5,
  },
];

export default function AboutPage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "About Us",
      description: "Learn about our team of SEO professionals, our mission, and our track record of delivering results for businesses worldwide.",
      url: "/about",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "About" },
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
        title="About SEO Expert Pro"
        subtitle="Your Trusted Partner in Search Engine Optimization"
        description="We help businesses of all sizes achieve sustainable growth through data-driven SEO strategies. With over a decade of experience across 24+ global markets, we deliver measurable results that impact your bottom line."
        breadcrumbs={[{ label: "About" }]}
        variant="gradient"
      />

      {/* ── Our Story ── */}
      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-2">
                Our Story
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                From a Solo Consultant to a Global SEO Team
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  SEO Expert Pro was founded with a simple mission: make professional-grade SEO
                  accessible to businesses of every size. What started as a one-person consultancy
                  has grown into a full-service SEO agency serving clients across six continents and
                  24+ markets.
                </p>
                <p>
                  Over the years, we've built a team of certified SEO professionals, content
                  strategists, and technical specialists — each bringing unique regional expertise
                  that helps us understand the nuances of every market we serve. Our approach
                  combines deep technical knowledge with creative problem-solving to deliver
                  strategies that actually work.
                </p>
                <p>
                  Today, we're proud to have helped over 500 businesses grow their organic presence,
                  generating more than $50M in attributed revenue for our clients. But we're just
                  getting started — the search landscape keeps evolving, and so do we.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl bg-brand-gradient-subtle border p-8 md:p-12">
                <div className="grid grid-cols-2 gap-6">
                  {stats.slice(0, 4).map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-3xl md:text-4xl font-bold text-brand-600 mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Values ── */}
      <section className="section-padding bg-muted/30">
        <Container>
          <SectionHeading
            subtitle="Our Values"
            title="What Drives Everything We Do"
            description="These core principles guide every strategy we build, every recommendation we make, and every relationship we nurture."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, i) => {
              const IconMap: Record<string, React.ElementType> = {
                Shield,
                Target,
                Award,
                TrendingUp,
              };
              const Icon = IconMap[value.icon] || Target;
              return (
                <div
                  key={i}
                  className="flex gap-5 rounded-xl border bg-card p-6 card-hover"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Our Approach ── */}
      <section className="section-padding">
        <Container size="md">
          <SectionHeading
            subtitle="Our Approach"
            title="A Proven Methodology That Delivers"
            description="We follow a structured, repeatable process that has been refined over hundreds of successful engagements."
            align="center"
          />
          <div className="space-y-6">
            {[
              {
                step: "01",
                title: "Comprehensive Audit",
                desc: "We start with a deep-dive analysis of your current SEO performance, technical health, content quality, and competitive landscape to identify the biggest opportunities.",
              },
              {
                step: "02",
                title: "Strategic Planning",
                desc: "Based on audit findings, we develop a prioritized roadmap aligned with your business goals — focusing on high-impact wins first while building toward long-term authority.",
              },
              {
                step: "03",
                title: "Tactical Execution",
                desc: "Our team implements the strategy across technical, on-page, content, and off-page SEO — with weekly progress updates and transparent communication throughout.",
              },
              {
                step: "04",
                title: "Continuous Optimization",
                desc: "SEO is never 'done.' We continuously monitor performance, adapt to algorithm changes, test new approaches, and refine strategies to maximize your ROI over time.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="flex gap-5 rounded-xl border bg-card p-6 card-hover"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white font-bold text-lg">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Team ── */}
      <section className="section-padding bg-muted/30">
        <Container>
          <SectionHeading
            subtitle="Our Team"
            title="Meet the Experts Behind Your Growth"
            description="A diverse team of certified SEO professionals, content strategists, and technical specialists — each with deep expertise in their domain."
            align="center"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="text-center rounded-xl border bg-card p-5 card-hover"
              >
                <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-brand-100 text-brand-700 text-lg font-bold mb-3">
                  {member.initials}
                </div>
                <h3 className="font-semibold text-sm leading-snug mb-1">{member.name}</h3>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Testimonials ── */}
      <section className="section-padding">
        <Container>
          <SectionHeading
            subtitle="What Clients Say"
            title="Real Words from Real Partners"
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard key={i} {...testimonial} />
            ))}
          </div>
        </Container>
      </section>

      {/* ── Stats Banner ── */}
      <section className="bg-brand-gradient py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <CtaSection
        title="Let's Grow Your Organic Presence"
        description="Ready to see what expert SEO can do for your business? Get a free audit and personalized growth plan."
        ctaText="Get Your Free Audit"
        ctaHref="/seo-audit"
        variant="centered"
      />
    </>
  );
}
