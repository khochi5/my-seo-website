import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { AuditForm } from "@/components/forms/audit-form";
import { Container } from "@/components/layout/container";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Free SEO Audit",
  description:
    "Get a comprehensive SEO audit of your website for free. Our experts will analyze your site and provide actionable recommendations.",
  keywords: ["free SEO audit", "website audit", "SEO analysis", "SEO checker", "site audit tool", "technical SEO audit"],
  alternates: { canonical: "https://seoexpertpro.com/seo-audit" },
  openGraph: {
    title: "Free SEO Audit",
    description: "Get a comprehensive SEO audit of your website for free. Our experts will analyze your site and provide actionable recommendations.",
    url: "https://seoexpertpro.com/seo-audit",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free SEO Audit",
    description: "Get a comprehensive SEO audit of your website for free. Our experts will analyze your site and provide actionable recommendations.",
  },
};

export default function SeoAuditPage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "Free SEO Audit",
      description: "Get a comprehensive SEO audit of your website for free. Our experts will analyze your site and provide actionable recommendations.",
      url: "/seo-audit",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Free SEO Audit" },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <PageHero
        title="Free SEO Audit"
        subtitle="Discover What's Holding Your Website Back"
        description="Our experts will analyze your website's SEO performance and provide a detailed report with actionable recommendations — at no cost to you."
        breadcrumbs={[{ label: "Free SEO Audit" }]}
        variant="gradient"
      />

      <section className="section-padding">
        <Container>
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold mb-4">What&apos;s Included</h2>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 mt-0.5">&#10003;</span>
                  <span>
                    <strong className="text-foreground">Technical Analysis</strong>{" "}
                    — Crawl errors, site speed, Core Web Vitals, indexing issues
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 mt-0.5">&#10003;</span>
                  <span>
                    <strong className="text-foreground">On-Page Review</strong> —
                    Meta tags, heading structure, content quality, keyword usage
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 mt-0.5">&#10003;</span>
                  <span>
                    <strong className="text-foreground">
                      Off-Page Assessment
                    </strong>{" "}
                    — Backlink profile, domain authority, competitive positioning
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 mt-0.5">&#10003;</span>
                  <span>
                    <strong className="text-foreground">
                      Local SEO Check
                    </strong>{" "}
                    — Google Business Profile, citations, local search visibility
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-emerald-500 mt-0.5">&#10003;</span>
                  <span>
                    <strong className="text-foreground">
                      Actionable Recommendations
                    </strong>{" "}
                    — Prioritized action items with expected impact
                  </span>
                </li>
              </ul>
              <div className="mt-8 p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Typical turnaround:</strong>{" "}
                  48 hours on business days. Your audit report will be delivered
                  via email in PDF format.
                </p>
              </div>
            </div>
            <div>
              <AuditForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
