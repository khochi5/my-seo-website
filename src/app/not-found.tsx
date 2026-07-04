import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { ArrowLeft, Search } from "lucide-react";

/**
 * Custom 404 Not Found page — matches site design system.
 * Provides helpful navigation options instead of the default Next.js 404.
 */
export default function NotFound() {
  return (
    <section className="section-padding">
      <Container size="sm">
        <div className="text-center py-16">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-100 mx-auto mb-8">
            <Search className="h-10 w-10 text-brand-600" />
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Page Not Found
          </h1>

          <p className="text-lg text-muted-foreground max-w-md mx-auto mb-8 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Let us help you find what you need.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              asChild
              className="bg-brand-600 hover:bg-brand-700 px-8"
            >
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">
                Contact Us
              </Link>
            </Button>
          </div>

          <div className="mt-12 pt-8 border-t">
            <p className="text-sm text-muted-foreground mb-4">
              Here are some helpful links instead:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              <Link href="/seo-services" className="text-brand-600 hover:underline font-medium">
                SEO Services
              </Link>
              <Link href="/locations" className="text-brand-600 hover:underline font-medium">
                Locations
              </Link>
              <Link href="/hire" className="text-brand-600 hover:underline font-medium">
                Hire Experts
              </Link>
              <Link href="/blog" className="text-brand-600 hover:underline font-medium">
                Blog
              </Link>
              <Link href="/case-studies" className="text-brand-600 hover:underline font-medium">
                Case Studies
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
