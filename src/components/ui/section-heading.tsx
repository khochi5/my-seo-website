import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Main heading text (h2) */
  title: string;
  /** Optional subtitle displayed above the title in brand color */
  subtitle?: string;
  /** Optional description paragraph below the title */
  description?: string;
  /** Alignment of the heading block */
  align?: "left" | "center";
  /** Additional class names for the wrapper */
  className?: string;
}

/**
 * SectionHeading — Consistent section title pattern used across all pages.
 *
 * Provides a visual hierarchy: subtitle (small, brand color) → title (large, bold)
 * → description (muted, medium).
 *
 * Usage:
 *   <SectionHeading
 *     subtitle="Our Services"
 *     title="Comprehensive SEO Solutions"
 *     description="We deliver measurable results..."
 *   />
 */
export function SectionHeading({
  title,
  subtitle,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 md:mb-14",
        align === "center" && "text-center",
        align === "left" && "text-left",
        className
      )}
    >
      {subtitle && (
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 mb-2">
          {subtitle}
        </p>
      )}
      <h2
        className={cn(
          "text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground",
          align === "center" && "max-w-3xl mx-auto"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed",
            align === "center" && "max-w-2xl mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
