import { Quote, Star } from "lucide-react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface TestimonialCardProps {
  quote: string;
  author?: string;
  role?: string;
  company?: string;
  rating?: number;
  avatarUrl?: string;
  initials?: string;
}

export function TestimonialCard({
  quote,
  author = "SEO Project Highlight",
  role,
  company,
  rating,
  avatarUrl,
  initials,
}: TestimonialCardProps) {
  const displayInitials =
    initials ||
    author
      .split(" ")
      .map((name) => name[0])
      .join("")
      .slice(0, 2);

  return (
    <Card className="h-full rounded-3xl border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
            <Quote className="h-5 w-5" />
          </div>

          {rating && (
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className={`h-4 w-4 ${
                    index < rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-200"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent>
        <blockquote className="text-sm leading-7 text-slate-600">
          “{quote}”
        </blockquote>

        <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={author}
              className="h-11 w-11 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-emerald-500 text-sm font-bold text-white">
              {displayInitials}
            </div>
          )}

          <div>
            <p className="font-semibold text-slate-950">{author}</p>
            {(role || company) && (
              <p className="text-sm text-muted-foreground">
                {[role, company].filter(Boolean).join(" • ")}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
