import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { DynamicIcon } from "@/components/icons/icon-map";

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

/**
 * FeatureCard — Simple feature display card with icon, title, and
 * description. Used in feature grids across service and hire pages.
 */
export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card className="card-hover h-full">
      <CardHeader>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-600 mb-3">
          <DynamicIcon name={icon} className="h-5 w-5" />
        </div>
        <CardTitle className="text-lg leading-snug">{title}</CardTitle>
        <CardDescription className="text-sm leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent />
    </Card>
  );
}
