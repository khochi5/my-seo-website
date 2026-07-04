import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/lib/types";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
}

/**
 * CaseStudyCard — Displays a case study with client name, industry badge,
 * and key result metrics. Used on the case-studies listing page.
 *
 * Note: Case studies are displayed as self-contained cards on the listing
 * page. No individual detail page is needed since all key metrics are
 * shown in the card itself.
 */
export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  return (
    <Card className="card-hover h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="secondary" className="text-xs">
            {caseStudy.industry}
          </Badge>
        </div>
        <CardTitle className="text-lg leading-snug">{caseStudy.title}</CardTitle>
        <CardDescription className="text-sm">
          {caseStudy.client}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        {/* Key metrics */}
        <div className="grid grid-cols-2 gap-3">
          {caseStudy.results.slice(0, 4).map((result, i) => (
            <div
              key={i}
              className="rounded-lg bg-brand-50 p-3 text-center"
            >
              <p className="text-lg font-bold text-brand-700">{result.value}</p>
              <p className="text-xs text-muted-foreground">{result.metric}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
