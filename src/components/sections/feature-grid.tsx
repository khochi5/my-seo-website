import { DynamicIcon } from "@/components/icons/icon-map";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";

interface FeatureGridProps {
  title: string;
  subtitle?: string;
  description?: string;
  features: { icon: string; title: string; description: string }[];
  columns?: 2 | 3 | 4;
}

/**
 * FeatureGrid — Responsive grid of feature cards with icon, title,
 * and description. Uses SectionHeading for consistent typography.
 */
export function FeatureGrid({
  title,
  subtitle,
  description,
  features,
  columns = 3,
}: FeatureGridProps) {
  const colsClass = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          title={title}
          subtitle={subtitle}
          description={description}
          align="center"
        />
        <div className={`grid grid-cols-1 ${colsClass} gap-6`}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-start gap-3 rounded-xl border bg-card p-6 card-hover"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                <DynamicIcon name={feature.icon} className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-base">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
