import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join our team of SEO professionals. Explore open positions and career opportunities at SEO Expert Pro.",
  keywords: ["SEO careers", "SEO jobs", "SEO job openings", "work at SEO agency", "remote SEO jobs", "SEO specialist jobs"],
  alternates: { canonical: "https://seoexpertpro.com/careers" },
  openGraph: {
    title: "Careers",
    description: "Join our team of SEO professionals. Explore open positions and career opportunities at SEO Expert Pro.",
    url: "https://seoexpertpro.com/careers",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers",
    description: "Join our team of SEO professionals. Explore open positions and career opportunities at SEO Expert Pro.",
  },
};

const openPositions = [
  {
    title: "Senior SEO Strategist",
    location: "Remote (US/UK)",
    type: "Full-time",
    department: "Strategy",
    description:
      "Lead SEO strategy for enterprise clients, manage a team of specialists, and drive measurable results.",
  },
  {
    title: "Technical SEO Specialist",
    location: "Remote (Global)",
    type: "Full-time",
    department: "Technical",
    description:
      "Perform technical audits, optimize site architecture, and implement structured data at scale.",
  },
  {
    title: "SEO Content Writer",
    location: "Remote (Global)",
    type: "Contract",
    department: "Content",
    description:
      "Create high-quality, SEO-optimized content across various industries and formats.",
  },
  {
    title: "Local SEO Manager",
    location: "Remote (US)",
    type: "Full-time",
    department: "Local SEO",
    description:
      "Manage local SEO campaigns, Google Business Profiles, and citation strategies for multi-location businesses.",
  },
  {
    title: "SEO Data Analyst",
    location: "Remote (Global)",
    type: "Full-time",
    department: "Analytics",
    description:
      "Analyze SEO performance data, build dashboards, and provide actionable insights to drive strategy.",
  },
];

export default function CareersPage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "Careers",
      description: "Join our team of SEO professionals. Explore open positions and career opportunities at SEO Expert Pro.",
      url: "/careers",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Careers" },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <PageHero
        title="Join Our Team"
        subtitle="Build Your Career at the Intersection of SEO and Innovation"
        description="We're always looking for talented SEO professionals who are passionate about driving results and pushing the boundaries of search optimization."
        breadcrumbs={[{ label: "Careers" }]}
        variant="gradient"
      />

      <section className="section-padding">
        <Container>
          <div className="max-w-4xl mx-auto mb-12">
            <h2 className="text-2xl font-bold mb-4">Why SEO Expert Pro?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <div className="text-2xl font-bold text-brand-600 mb-1">
                  Remote-First
                </div>
                <p className="text-sm text-muted-foreground">
                  Work from anywhere in the world with flexible hours
                </p>
              </div>
              <div className="text-center p-4">
                <div className="text-2xl font-bold text-brand-600 mb-1">
                  Growth
                </div>
                <p className="text-sm text-muted-foreground">
                  Continuous learning with training budgets and conference support
                </p>
              </div>
              <div className="text-center p-4">
                <div className="text-2xl font-bold text-brand-600 mb-1">
                  Impact
                </div>
                <p className="text-sm text-muted-foreground">
                  Work with clients worldwide and see the results of your work
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Open Positions</h2>
            <div className="space-y-4">
              {openPositions.map((position, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <CardTitle className="text-lg">{position.title}</CardTitle>
                      <Badge variant="secondary">{position.type}</Badge>
                      <Badge variant="outline">{position.department}</Badge>
                    </div>
                    <CardDescription>{position.location}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <p className="text-sm text-muted-foreground">
                      {position.description}
                    </p>
                    <Button asChild variant="outline" className="shrink-0">
                      <Link href="/contact">Apply</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
