import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { BreadcrumbNav } from "@/components/layout/breadcrumb-nav";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  /** Page title (h1) */
  title: string;
  /** Highlighted subtitle in brand color */
  subtitle?: string;
  /** Descriptive paragraph below the title */
  description?: string;
  /** Breadcrumb trail items (Home is auto-prepended) */
  breadcrumbs?: BreadcrumbItem[];
  /** Background style variant */
  variant?: "gradient" | "subtle" | "plain";
  /** Additional class names */
  className?: string;
}

/**
 * PageHero — Inner page hero banner used on service, location, hire, and
 * static pages. Smaller than the home HeroSection, with breadcrumb support.
 *
 * Usage:
 *   <PageHero
 *     title="Local SEO Services"
 *     subtitle="Dominate Your Local Market"
 *     description="Get found by customers..."
 *     breadcrumbs={[
 *       { label: "Services", href: "/seo-services" },
 *       { label: "Local SEO" },
 *     ]}
 *   />
 */
export function PageHero({
  title,
  subtitle,
  description,
  breadcrumbs,
  variant = "gradient",
  className,
}: PageHeroProps) {
  const bgClass = {
    gradient: "bg-brand-gradient-subtle",
    subtle: "bg-muted/50",
    plain: "bg-background",
  }[variant];

  return (
    <section className={cn("py-12 md:py-16 lg:py-20 border-b", bgClass, className)}>
      <Container>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="mb-6">
            <BreadcrumbNav
              items={[{ label: "Home", href: "/" }, ...breadcrumbs]}
            />
          </div>
        )}
        <div className="max-w-3xl">
          {subtitle && (
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-2">
              {subtitle}
            </p>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
