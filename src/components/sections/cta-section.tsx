import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";

interface CtaSectionProps {
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  variant?: "full-width" | "centered" | "split";
}

export function CtaSection({
  title,
  description,
  ctaText,
  ctaHref,
  variant = "centered",
}: CtaSectionProps) {
  if (variant === "full-width") {
    return (
      <section className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(99,102,241,0.35),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(16,185,129,0.22),transparent_30%)]" />

        <Container className="relative">
          <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 text-center shadow-2xl backdrop-blur md:p-12">
            <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-brand-100">
              <Sparkles className="h-4 w-4 text-emerald-300" />
              Free SEO growth review
            </div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                asChild
                className="rounded-full bg-white px-8 text-slate-950 shadow-lg hover:bg-brand-50"
              >
                <Link href={ctaHref}>
                  {ctaText}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                No obligation. Clear next steps.
              </div>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  if (variant === "split") {
    return (
      <section className="section-padding bg-white">
        <Container>
          <div className="rounded-3xl border border-brand-100 bg-brand-gradient-subtle p-8 md:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
                <p className="mt-3 text-muted-foreground">{description}</p>
              </div>
              <Button
                size="lg"
                asChild
                className="rounded-full bg-brand-600 hover:bg-brand-700"
              >
                <Link href={ctaHref}>
                  {ctaText}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="section-padding bg-white">
      <Container size="md" className="text-center">
        <div className="rounded-3xl border border-brand-100 bg-brand-gradient-subtle p-8 shadow-sm md:p-12">
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            {description}
          </p>
          <Button
            size="lg"
            asChild
            className="mt-8 rounded-full bg-brand-600 hover:bg-brand-700"
          >
            <Link href={ctaHref}>
              {ctaText}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
