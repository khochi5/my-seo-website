import Link from "next/link";
import { locations, getAllRegions } from "@/lib/data";
import { MapPin } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * RelatedLocations — Shows locations grouped by region for internal linking.
 * Used at the bottom of location detail pages.
 *
 * Fixed: Links now point to /locations/{slug}.
 */
export function RelatedLocations() {
  const regions = getAllRegions();

  return (
    <section className="section-padding bg-muted/30">
      <Container>
        <SectionHeading
          title="Our SEO Service Locations"
          description="Professional SEO services available worldwide"
          align="center"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regions.map((region) => {
            const regionLocations = locations.filter(
              (l) => l.region === region
            );
            return (
              <div key={region}>
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brand-600" />
                  {region}
                </h3>
                <ul className="flex flex-col gap-1.5">
                  {regionLocations.map((loc) => (
                    <li key={loc.slug}>
                      <Link
                        href={`/locations/${loc.slug}`}
                        className="text-sm text-muted-foreground hover:text-brand-600 transition-colors flex items-center gap-1.5"
                      >
                        <span className="h-1 w-1 rounded-full bg-brand-300 shrink-0" />
                        {loc.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
