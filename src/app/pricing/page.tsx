import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent SEO pricing plans for businesses of all sizes. Starter, Professional, and Enterprise packages available.",
  keywords: ["SEO pricing", "SEO plans", "SEO packages", "SEO cost", "affordable SEO", "enterprise SEO pricing"],
  alternates: { canonical: "https://seoexpertpro.com/pricing" },
  openGraph: {
    title: "Pricing",
    description: "Transparent SEO pricing plans for businesses of all sizes. Starter, Professional, and Enterprise packages available.",
    url: "https://seoexpertpro.com/pricing",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing",
    description: "Transparent SEO pricing plans for businesses of all sizes. Starter, Professional, and Enterprise packages available.",
  },
};

const plans = [
  {
    name: "Starter",
    price: "$499",
    period: "/month",
    description:
      "Perfect for small businesses just getting started with SEO. Essential optimization to build your foundation.",
    features: [
      "Up to 10 keyword targeting",
      "On-page SEO optimization",
      "Google Business Profile setup",
      "Monthly performance report",
      "Basic technical audit",
      "Email support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    price: "$1,499",
    period: "/month",
    description:
      "Ideal for growing businesses that want to compete in their market. Comprehensive SEO with ongoing optimization.",
    features: [
      "Up to 30 keyword targeting",
      "Full on-page & off-page SEO",
      "Content strategy & creation",
      "Weekly performance reports",
      "Comprehensive technical SEO",
      "Link building campaign",
      "Dedicated account manager",
      "Priority support",
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description:
      "For large organizations with complex needs. Tailored strategies with dedicated teams and advanced analytics.",
    features: [
      "Unlimited keyword targeting",
      "Full-service SEO management",
      "Content team & editorial calendar",
      "Real-time analytics dashboard",
      "Advanced technical SEO",
      "Enterprise link building",
      "Multi-region/multi-language",
      "Dedicated SEO team",
      "Executive strategy sessions",
      "24/7 priority support",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function PricingPage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "Pricing",
      description: "Transparent SEO pricing plans for businesses of all sizes. Starter, Professional, and Enterprise packages available.",
      url: "/pricing",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Pricing" },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <PageHero
        title="Simple, Transparent Pricing"
        subtitle="Choose the Plan That Fits Your Business"
        description="No hidden fees, no long-term contracts. Every plan includes a dedicated account manager and measurable results."
        breadcrumbs={[{ label: "Pricing" }]}
        variant="gradient"
      />

      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative ${
                  plan.popular
                    ? "border-emerald-500 border-2 shadow-lg"
                    : ""
                }`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                      >
                        <span className="text-emerald-500 mt-0.5">&#10003;</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className="w-full"
                    variant={plan.popular ? "default" : "outline"}
                  >
                    <Link href="/contact">{plan.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 text-center">
        <Container>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            All plans require a minimum 3-month commitment for best results. Prices
            may vary based on market competitiveness and project scope.{" "}
            <Link href="/contact" className="text-brand-600 hover:underline">
              Contact us
            </Link>{" "}
            for a custom quote.
          </p>
        </Container>
      </section>
    </>
  );
}
