import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { LocationCard } from "@/components/cards/location-card";
import { CtaSection } from "@/components/sections/cta-section";
import { Container } from "@/components/layout/container";
import { locations, getAllRegions, getLocationsByRegion } from "@/lib/data";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "SEO services available in 24+ locations worldwide. Find an SEO expert near you across Asia, North America, Europe, Middle East, Africa, and more.",
  keywords: [
    "SEO services near me",
    "SEO expert worldwide",
    "local SEO services",
    "global SEO company",
  ],
  alternates: { canonical: "https://seoexpertpro.com/locations" },
  openGraph: {
    title: "Locations",
    description: "SEO services available in 24+ locations worldwide. Find an SEO expert near you across Asia, North America, Europe, Middle East, Africa, and more.",
    url: "https://seoexpertpro.com/locations",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Locations",
    description: "SEO services available in 24+ locations worldwide. Find an SEO expert near you across Asia, North America, Europe, Middle East, Africa, and more.",
  },
};

export default function LocationsHubPage() {
  const regions = getAllRegions();

  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "Locations",
      description: "SEO services available in 24+ locations worldwide. Find an SEO expert near you across Asia, North America, Europe, Middle East, Africa, and more.",
      url: "/locations",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Locations" },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <PageHero
        title="Our Global Presence"
        subtitle="SEO Expertise in 24+ Locations"
        description="Wherever your business operates, our local SEO experts understand the market dynamics and search landscape to deliver results that matter."
        breadcrumbs={[{ label: "Locations" }]}
        variant="gradient"
      />

      <section className="section-padding">
        <Container>
          {regions.map((region) => {
            const regionLocations = getLocationsByRegion(region);
            return (
              <div key={region} className="mb-12 last:mb-0">
                <h2 className="text-2xl font-bold mb-6 pb-2 border-b">
                  {region}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {regionLocations.map((location) => (
                    <LocationCard key={location.slug} location={location} />
                  ))}
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      <CtaSection
        title="Don't See Your Location?"
        description="We serve clients worldwide. Contact us to discuss SEO services for your market."
        ctaText="Contact Us"
        ctaHref="/contact"
      />
    </>
  );
}
