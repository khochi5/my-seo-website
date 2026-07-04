import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/layout/container";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of service for SEO Expert Pro. Read our terms and conditions for using our SEO services.",
  alternates: { canonical: "https://seoexpertpro.com/terms-of-service" },
  openGraph: {
    title: "Terms of Service",
    description: "Terms of service for SEO Expert Pro. Read our terms and conditions for using our SEO services.",
    url: "https://seoexpertpro.com/terms-of-service",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service",
    description: "Terms of service for SEO Expert Pro. Read our terms and conditions for using our SEO services.",
  },
};

export default function TermsOfServicePage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "Terms of Service",
      description: "Terms of service for SEO Expert Pro. Read our terms and conditions for using our SEO services.",
      url: "/terms-of-service",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Terms of Service" },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <PageHero
        title="Terms of Service"
        subtitle="Our Terms and Conditions"
        breadcrumbs={[{ label: "Terms of Service" }]}
        variant="subtle"
      />

      <section className="section-padding">
        <Container size="sm">
          <p className="text-sm text-muted-foreground mb-8">
            Last updated: January 1, 2025
          </p>

          <div className="prose-article space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-3">
                1. Acceptance of Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using the services provided by SEO Expert Pro, you
                agree to be bound by these Terms of Service. If you do not agree to
                these terms, please do not use our services.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">
                2. Description of Services
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                SEO Expert Pro provides search engine optimization (SEO) services
                including but not limited to: SEO audits, on-page optimization,
                off-page optimization, technical SEO, content strategy, local SEO,
                and SEO consulting. The specific services provided will be outlined
                in your service agreement.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">
                3. Client Responsibilities
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Clients are responsible for providing timely access to necessary
                platforms, tools, and information required for service delivery.
                This includes website access, analytics accounts, and any other
                credentials needed to perform SEO work. Delays in providing access
                may impact project timelines and results.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">
                4. Results Disclaimer
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                While we strive to achieve the best possible results for our
                clients, SEO results cannot be guaranteed. Search engine algorithms
                are controlled by third parties and can change at any time. We do
                not guarantee specific rankings, traffic levels, or revenue
                outcomes. Our commitment is to apply industry best practices and
                proven strategies to improve your search visibility.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">
                5. Payment Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Payment terms are outlined in your service agreement. Unless
                otherwise specified, monthly services are billed at the beginning
                of each month. Late payments may result in service suspension.
                All fees are non-refundable once services have been rendered.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">
                6. Intellectual Property
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                All content, strategies, and materials created by SEO Expert Pro
                during the course of service delivery remain the intellectual
                property of SEO Expert Pro until full payment has been received.
                Upon full payment, all deliverables created specifically for the
                client will be transferred to the client.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">
                7. Limitation of Liability
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                SEO Expert Pro shall not be liable for any indirect, incidental,
                special, consequential, or punitive damages resulting from the use
                of our services. Our total liability for any claim arising from
                these terms shall not exceed the total fees paid by the client in
                the three months preceding the claim.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">8. Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about these Terms of Service, please
                contact us at legal@seoexpertpro.com or through our{" "}
                <a href="/contact" className="text-brand-600 hover:underline">
                  contact page
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
