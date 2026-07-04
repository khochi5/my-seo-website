import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { DynamicIcon } from "@/components/icons/icon-map";
import type { Service } from "@/lib/types";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="group relative h-full overflow-hidden rounded-3xl border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_24px_70px_rgba(79,70,229,0.14)]">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-600 via-indigo-400 to-emerald-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <CardHeader className="pb-3">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-emerald-50 text-brand-700 ring-1 ring-brand-100 transition-transform duration-300 group-hover:scale-105">
          <DynamicIcon name={service.icon} className="h-6 w-6" />
        </div>

        <CardTitle className="text-xl leading-snug text-slate-950">
          {service.title}
        </CardTitle>
        <CardDescription className="line-clamp-3 text-sm leading-6">
          {service.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="space-y-2">
          {service.features.slice(0, 3).map((feature) => (
            <div key={feature} className="flex items-start gap-2 text-sm text-slate-600">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <span>{feature}</span>
            </div>
          ))}

          {service.features.length > 3 && (
            <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-muted-foreground">
              +{service.features.length - 3} more
            </span>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Link
          href={`/seo-services/${service.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
        >
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </CardFooter>
    </Card>
  );
}
