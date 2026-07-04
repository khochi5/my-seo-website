import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Location } from "@/lib/types";

interface LocationCardProps {
  location: Location;
}

export function LocationCard({ location }: LocationCardProps) {
  return (
    <Card className="group h-full overflow-hidden rounded-3xl border-brand-100/80 bg-white/90 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl">
      <CardHeader className="pb-3">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
            <MapPin className="h-5 w-5" />
          </div>
          <Badge className="rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-50">
            {location.region}
          </Badge>
        </div>

        <CardTitle className="text-lg leading-snug text-slate-950">
          {location.name}
        </CardTitle>
        <CardDescription className="line-clamp-2 text-sm leading-6">
          {location.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="flex flex-wrap gap-1.5">
          {location.cities.slice(0, 4).map((city) => (
            <span
              key={city}
              className="rounded-full border border-slate-100 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
            >
              {city}
            </span>
          ))}

          {location.cities.length > 4 && (
            <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
              +{location.cities.length - 4}
            </span>
          )}
        </div>

        <div className="mt-5 rounded-2xl bg-slate-50 p-3">
          <p className="text-sm font-semibold text-slate-950">
            {location.keywordCount}
          </p>
          <p className="text-xs text-muted-foreground">targeted keywords</p>
        </div>
      </CardContent>

      <CardFooter>
        <Link
          href={`/locations/${location.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
        >
          Explore {location.name}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </CardFooter>
    </Card>
  );
}
