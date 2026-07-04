import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Gauge,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  ctaSecondaryText?: string;
  ctaSecondaryHref?: string;
  backgroundStyle?: "gradient" | "pattern" | "plain";
}

const auditStats = [
  { label: "Organic clicks", value: "+148%", tone: "text-emerald-600" },
  { label: "Ranking keywords", value: "2.4k", tone: "text-brand-700" },
  { label: "Technical score", value: "94/100", tone: "text-slate-950" },
];

const keywordRows = [
  { keyword: "local seo services", position: "#3", change: "+11" },
  { keyword: "seo expert", position: "#5", change: "+8" },
  { keyword: "technical seo audit", position: "#2", change: "+14" },
];

export function HeroSection({
  title,
  subtitle,
  description,
  ctaText,
  ctaHref,
  ctaSecondaryText,
  ctaSecondaryHref,
  backgroundStyle = "gradient",
}: HeroSectionProps) {
  const bgClass = {
    gradient:
      "bg-[radial-gradient(circle_at_15%_20%,rgba(99,102,241,0.18),transparent_32%),radial-gradient(circle_at_85%_10%,rgba(16,185,129,0.16),transparent_30%),linear-gradient(135deg,#ffffff_0%,#eef2ff_48%,#ecfdf5_100%)]",
    pattern:
      "bg-[linear-gradient(to_right,var(--brand-100)_1px,transparent_1px),linear-gradient(to_bottom,var(--brand-100)_1px,transparent_1px)] bg-[size:24px_24px]",
    plain: "bg-background",
  }[backgroundStyle];

  return (
    <section className={`relative overflow-hidden pb-24 pt-16 sm:pt-20 lg:pb-32 lg:pt-24 ${bgClass}`}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent" />

      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 text-emerald-500" />
              {subtitle}
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              {title}
            </h1>

            {description && (
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                {description}
              </p>
            )}

            {(ctaText || ctaSecondaryText) && (
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                {ctaText && ctaHref && (
                  <Button
                    size="lg"
                    asChild
                    className="rounded-full bg-brand-600 px-7 text-white shadow-lg shadow-brand-600/20 hover:bg-brand-700"
                  >
                    <Link href={ctaHref}>
                      {ctaText}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                )}

                {ctaSecondaryText && ctaSecondaryHref && (
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="rounded-full border-slate-200 bg-white/80 px-7 shadow-sm hover:bg-white"
                  >
                    <Link href={ctaSecondaryHref}>{ctaSecondaryText}</Link>
                  </Button>
                )}
              </div>
            )}

            <div className="mt-8 grid max-w-2xl gap-3 text-sm text-slate-600 sm:grid-cols-3">
              {[
                "No black-hat shortcuts",
                "Clear SEO roadmap",
                "Monthly progress reports",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-8 top-10 hidden rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur md:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Lead growth</p>
                  <p className="font-bold text-slate-950">+67%</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/70 bg-white/90 p-4 shadow-[0_30px_90px_rgba(30,41,59,0.18)] backdrop-blur">
              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-950 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-brand-100">SEO Audit Preview</p>
                    <p className="mt-1 text-xs text-slate-400">Live campaign dashboard</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Search className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  {auditStats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl bg-white p-3">
                      <p className={`text-lg font-bold ${stat.tone}`}>{stat.value}</p>
                      <p className="mt-1 text-[11px] leading-4 text-slate-500">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-2xl bg-white p-4 text-slate-950">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="font-semibold">Ranking growth</p>
                      <p className="text-xs text-muted-foreground">Last 6 months</p>
                    </div>
                    <TrendingUp className="h-5 w-5 text-brand-600" />
                  </div>

                  <div className="flex h-28 items-end gap-2">
                    {[34, 42, 55, 63, 76, 92].map((height, index) => (
                      <div key={height} className="flex flex-1 items-end">
                        <div
                          className="w-full rounded-t-xl bg-gradient-to-t from-brand-600 to-emerald-400"
                          style={{ height: `${height}%`, opacity: 0.72 + index * 0.04 }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {keywordRows.map((row) => (
                    <div
                      key={row.keyword}
                      className="grid grid-cols-[1fr_auto_auto] items-center gap-3 rounded-2xl bg-white/10 px-3 py-3 text-sm"
                    >
                      <span className="truncate text-slate-100">{row.keyword}</span>
                      <span className="font-semibold text-white">{row.position}</span>
                      <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-xs font-semibold text-emerald-300">
                        {row.change}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-2 rounded-2xl border border-white/70 bg-white p-4 shadow-xl md:-right-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Gauge className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Site health</p>
                  <p className="font-bold text-slate-950">Excellent</p>
                </div>
              </div>
            </div>

            <div className="absolute right-10 top-[-18px] hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-lg lg:flex lg:items-center lg:gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              White-hat only
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
