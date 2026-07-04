import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { RelatedServices } from "@/components/sections/related-services";
import { RelatedLocations } from "@/components/sections/related-locations";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import type { SEOPageConfig } from "@/lib/seo-page-data";
import {
  generateServiceSchema,
  generateLocalBusinessSchema,
  generateFaqSchema,
  generateBreadcrumbSchema,
  combineSchemas,
} from "@/lib/schema";

/**
 * SEOPageTemplate — Reusable dynamic page template for all CSV-driven
 * SEO pages (services, locations, hire).
 *
 * Renders a consistent, SEO-friendly page structure with:
 * - PageHero (H1, breadcrumbs, subtitle, description)
 * - Overview section with stats
 * - Feature cards grid (services)
 * - Badge cloud (cities, engagement types)
 * - Service links grid (locations)
 * - Process/How-it-works steps (hire)
 * - FAQ accordion
 * - Internal links (related services/locations)
 * - CTA section
 *
 * Each section is optional and rendered based on the page config.
 * This ensures the template adapts naturally to each page type
 * without conditional spaghetti in the page files.
 *
 * Usage:
 *   const config = serviceToPageConfig(service);
 *   return <SEOPageTemplate config={config} />;
 */

interface SEOPageTemplateProps {
  config: SEOPageConfig;
}

export function SEOPageTemplate({ config }: SEOPageTemplateProps) {
  // Build schema markup based on page type
  const schemas: object[] = [];

  // Breadcrumb schema for all pages
  schemas.push(
    generateBreadcrumbSchema(
      config.breadcrumbs.map((crumb) => ({
        name: crumb.label,
        url: crumb.href,
      }))
    )
  );

  // Page-type-specific schema
  if (config.pageType === "service") {
    schemas.push(
      generateServiceSchema({
        name: config.metaTitle,
        description: config.metaDescription,
        url: config.canonicalUrl.replace("https://seoexpertpro.com", ""),
      })
    );
  }

  if (config.pageType === "location") {
    // Extract location info from breadcrumbs
    const locationName = config.breadcrumbs[config.breadcrumbs.length - 1]?.label ?? "";
    schemas.push(
      generateLocalBusinessSchema({
        name: locationName,
        description: config.metaDescription,
        url: config.canonicalUrl.replace("https://seoexpertpro.com", ""),
        area: locationName,
        country: locationName,
      })
    );
  }

  // FAQ schema (all page types)
  if (config.faq && config.faq.items.length > 0) {
    schemas.push(generateFaqSchema(config.faq.items));
  }

  const schemaMarkup = combineSchemas(...schemas);

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      {/* ── Hero ── */}
      <PageHero
        title={config.h1}
        subtitle={config.heroSubtitle}
        description={config.heroDescription}
        breadcrumbs={config.breadcrumbs}
        variant="gradient"
      />

      {/* ── Overview + Stats ── */}
      <OverviewSection config={config} />

      {/* ── Features (services) ── */}
      {config.features && (
        <FeatureGrid
          title={config.features.sectionTitle}
          subtitle={config.features.sectionSubtitle}
          features={config.features.items}
        />
      )}

      {/* ── Badges (cities, engagement types) ── */}
      {config.badges && <BadgesSection config={config} />}

      {/* ── Service Links (locations) ── */}
      {config.serviceLinks && <ServiceLinksSection config={config} />}

      {/* ── Process/How It Works (hire) ── */}
      {config.process && <ProcessSection config={config} />}

      {/* ── FAQ ── */}
      {config.faq && config.faq.items.length > 0 && (
        <FaqSection
          title="Frequently Asked Questions"
          items={config.faq.items}
        />
      )}

      {/* ── Internal Links ── */}
      {config.relatedLinks && (
        <InternalLinksSection config={config} />
      )}

      {/* ── CTA ── */}
      <CtaSection
        title={config.cta.title}
        description={config.cta.description}
        ctaText={config.cta.buttonText}
        ctaHref={config.cta.buttonHref}
      />
    </>
  );
}

// ── Sub-sections (internal) ──

function OverviewSection({ config }: { config: SEOPageConfig }) {
  const { overview } = config;

  return (
    <section className="section-padding">
      <Container size="lg">
        <div className="max-w-4xl mx-auto">
          <SectionHeading
            title={overview.title}
            align="left"
          />

          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>{overview.body}</p>
            {overview.extendedBody && (
              <p>{overview.extendedBody}</p>
            )}
          </div>

          {overview.stats && overview.stats.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
              {overview.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-4 bg-muted/50 rounded-xl border border-border/50"
                >
                  <div className="text-2xl font-bold text-brand-600">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

function BadgesSection({ config }: { config: SEOPageConfig }) {
  const { badges } = config;
  if (!badges) return null;

  return (
    <section className="section-padding bg-muted/30">
      <Container>
        <SectionHeading
          title={badges.sectionTitle}
          description={badges.sectionDescription}
          align="center"
        />
        <div className="flex flex-wrap gap-3 justify-center max-w-3xl mx-auto">
          {badges.items.map((item) => (
            <Badge
              key={item}
              variant="secondary"
              className="text-sm py-1.5 px-4"
            >
              {item}
            </Badge>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServiceLinksSection({ config }: { config: SEOPageConfig }) {
  const { serviceLinks } = config;
  if (!serviceLinks) return null;

  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          title={serviceLinks.sectionTitle}
          description="Comprehensive SEO solutions available in your area"
          align="center"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {serviceLinks.items.map((item) => (
            <Link key={item.slug} href={`/seo-services/${item.slug}`}>
              <Card className="h-full hover:shadow-md transition-shadow card-hover">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-2 text-sm">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProcessSection({ config }: { config: SEOPageConfig }) {
  const { process } = config;
  if (!process) return null;

  return (
    <section className="section-padding bg-muted/30">
      <Container size="lg">
        <SectionHeading
          title={process.sectionTitle}
          description="A simple, proven process to get you the results you need"
          align="center"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {process.steps.map((step, index) => (
            <div key={index} className="text-center p-6">
              <div className="h-14 w-14 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center mx-auto mb-5 text-brand-600 dark:text-brand-400 font-bold text-xl">
                {index + 1}
              </div>
              <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function InternalLinksSection({ config }: { config: SEOPageConfig }) {
  const { relatedLinks } = config;
  if (!relatedLinks) return null;

  return (
    <>
      {relatedLinks.showServices && (
        <RelatedServices currentSlug={relatedLinks.currentServiceSlug} />
      )}
      {relatedLinks.showLocations && (
        <RelatedLocations />
      )}
    </>
  );
}
