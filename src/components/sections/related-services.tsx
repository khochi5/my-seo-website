import Link from "next/link";
import { services } from "@/lib/data";
import { DynamicIcon } from "@/components/icons/icon-map";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

interface RelatedServicesProps {
  currentSlug?: string;
}

/**
 * RelatedServices — Shows related service links (excluding the current page).
 * Used at the bottom of service detail pages for internal linking.
 *
 * Fixed: Links now point to /seo-services/{slug}.
 */
export function RelatedServices({ currentSlug }: RelatedServicesProps) {
  const related = currentSlug
    ? services.filter((s) => s.slug !== currentSlug)
    : services;

  return (
    <section className="section-padding bg-muted/30">
      <Container>
        <SectionHeading
          title="Related SEO Services"
          description="Explore our full range of professional SEO solutions"
          align="center"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {related.slice(0, 6).map((service) => (
            <Link
              key={service.slug}
              href={`/seo-services/${service.slug}`}
              className="group flex items-start gap-4 rounded-xl border bg-card p-5 card-hover"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
                <DynamicIcon name={service.icon} className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm group-hover:text-brand-600 transition-colors">
                  {service.shortTitle}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-brand-600 transition-colors mt-0.5" />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
