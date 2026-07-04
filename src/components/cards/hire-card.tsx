import Link from "next/link";
import { ArrowRight, Briefcase } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DynamicIcon } from "@/components/icons/icon-map";
import type { HirePage } from "@/lib/types";

interface HireCardProps {
  hirePage: HirePage;
}

export function HireCard({ hirePage }: HireCardProps) {
  return (
    <Card className="group h-full overflow-hidden rounded-3xl border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl">
      <CardHeader className="pb-3">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-emerald-50 text-brand-700 ring-1 ring-brand-100">
            <DynamicIcon name={hirePage.icon} className="h-5 w-5" />
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-slate-500">
            <Briefcase className="h-4 w-4" />
          </div>
        </div>

        <CardTitle className="text-lg leading-snug text-slate-950">
          {hirePage.title}
        </CardTitle>
        <CardDescription className="line-clamp-3 text-sm leading-6">
          {hirePage.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="flex flex-wrap gap-1.5">
          {hirePage.engagementTypes.map((type) => (
            <Badge
              key={type}
              variant="outline"
              className="rounded-full border-brand-100 bg-brand-50/70 text-brand-700"
            >
              {type}
            </Badge>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-3">
          <p className="text-sm font-semibold text-slate-950">
            {hirePage.keywordCount}
          </p>
          <p className="text-xs text-muted-foreground">targeted keywords</p>
        </div>
      </CardContent>

      <CardFooter>
        <Link
          href={`/hire/${hirePage.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
        >
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </CardFooter>
    </Card>
  );
}
