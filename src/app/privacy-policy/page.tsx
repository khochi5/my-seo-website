import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/layout/container";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for SEO Expert Pro. Learn how we collect, use, and protect your personal information.",
  alternates: { canonical: "https://seoexpertpro.com/privacy-policy" },
  openGraph: {
    title: "Privacy Policy",
    description: "Privacy policy for SEO Expert Pro. Learn how we collect, use, and protect your personal information.",
    url: "https://seoexpertpro.com/privacy-policy",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy",
    description: "Privacy policy for SEO Expert Pro. Learn how we collect, use, and protect your personal information.",
  },
};

export default function PrivacyPolicyPage() {
  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "Privacy Policy",
      description: "Privacy policy for SEO Expert Pro. Learn how we collect, use, and protect your personal information.",
      url: "/privacy-policy",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Privacy Policy" },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      <PageHero
        title="Privacy Policy"
        subtitle="How We Handle Your Information"
        breadcrumbs={[{ label: "Privacy Policy" }]}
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
                1. Information We Collect
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We collect information you provide directly to us, such as when you
                fill out a contact form, request an SEO audit, subscribe to our
                newsletter, or communicate with us. This may include your name,
                email address, phone number, company name, website URL, and any
                other information you choose to provide.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">
                2. How We Use Your Information
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We use the information we collect to provide, maintain, and improve
                our services, communicate with you about your account or our
                services, send you technical notices and support messages, respond
                to your inquiries, and protect the rights and safety of SEO Expert
                Pro and our users.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">
                3. Information Sharing
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We do not sell, trade, or otherwise transfer your personal
                information to third parties without your consent. We may share
                information with trusted service providers who assist us in
                operating our website and conducting our business, as long as they
                agree to keep this information confidential.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">4. Data Security</h2>
              <p className="text-muted-foreground leading-relaxed">
                We implement appropriate technical and organizational measures to
                protect your personal information against unauthorized access,
                alteration, disclosure, or destruction. However, no method of
                transmission over the Internet is 100% secure, and we cannot
                guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">5. Cookies</h2>
              <p className="text-muted-foreground leading-relaxed">
                We use cookies and similar technologies to collect information
                about your browsing activities. You can instruct your browser to
                refuse all cookies or to indicate when a cookie is being sent.
                However, some features of our services may not function properly
                without cookies.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">6. Your Rights</h2>
              <p className="text-muted-foreground leading-relaxed">
                You have the right to access, correct, or delete your personal
                information at any time. You may also opt out of receiving
                promotional communications from us. To exercise these rights,
                please contact us at privacy@seoexpertpro.com.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">7. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about this Privacy Policy, please
                contact us at privacy@seoexpertpro.com or through our{" "}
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
