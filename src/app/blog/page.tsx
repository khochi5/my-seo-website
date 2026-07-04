import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { BlogCard } from "@/components/cards/blog-card";
import { BlogSidebar } from "@/components/sections/blog-sidebar";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { blogPosts, blogCategories, getBlogPostsByCategory, getBlogPostsByTag, getFeaturedPosts } from "@/data/blog";
import Link from "next/link";
import { generateWebPageSchema, generateBreadcrumbSchema, combineSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "SEO insights, tips, and industry updates from our team of experts. Stay ahead of the latest search engine optimization trends.",
  keywords: [
    "SEO blog",
    "SEO tips",
    "SEO insights",
    "search engine optimization",
    "local SEO guide",
    "technical SEO",
  ],
  alternates: { canonical: "https://seoexpertpro.com/blog" },
  openGraph: {
    title: "Blog",
    description: "SEO insights, tips, and industry updates from our team of experts. Stay ahead of the latest search engine optimization trends.",
    url: "https://seoexpertpro.com/blog",
    siteName: "SEO Expert Pro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog",
    description: "SEO insights, tips, and industry updates from our team of experts. Stay ahead of the latest search engine optimization trends.",
  },
};

// ── Category Filter Component (client-rendered) ──
// We use URL search params for category/tag filtering.
// Since this is a server component, we read searchParams from the page props.

interface BlogPageProps {
  searchParams: Promise<{ category?: string; tag?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const filters = await searchParams;
  const activeCategory = filters.category || "";
  const activeTag = filters.tag || "";

  // Filter posts based on active category or tag
  let filteredPosts = blogPosts;
  if (activeCategory) {
    filteredPosts = getBlogPostsByCategory(activeCategory);
  } else if (activeTag) {
    filteredPosts = getBlogPostsByTag(activeTag);
  }

  const featuredPosts = getFeaturedPosts();
  const regularPosts = filteredPosts.filter((p) => !p.featured);
  const displayFeatured = !activeCategory && !activeTag ? featuredPosts : [];

  // Find active category name for the heading
  const activeCategoryObj = blogCategories.find(
    (c) => c.slug === activeCategory
  );

  const schemaMarkup = combineSchemas(
    generateWebPageSchema({
      title: "Blog",
      description: "SEO insights, tips, and industry updates from our team of experts. Stay ahead of the latest search engine optimization trends.",
      url: "/blog",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Blog" },
    ])
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />
      {/* ── Hero ── */}
      <PageHero
        title={activeCategoryObj ? `${activeCategoryObj.name} Articles` : "SEO Blog"}
        subtitle="Insights & Strategies"
        description={
          activeCategoryObj
            ? activeCategoryObj.description
            : "Expert analysis, actionable tips, and the latest SEO strategies from our team. Stay informed and ahead of the competition."
        }
        breadcrumbs={[{ label: "Blog" }]}
        variant="gradient"
      />

      {/* ── Category Chips ── */}
      <section className="py-4 border-b bg-muted/30">
        <Container>
          <div className="flex flex-wrap gap-2 items-center">
            <Link href="/blog">
              <Badge
                variant={!activeCategory && !activeTag ? "default" : "secondary"}
                className="cursor-pointer text-xs hover:bg-brand-50 hover:text-brand-700 transition-colors"
              >
                All
              </Badge>
            </Link>
            {blogCategories.map((cat) => (
              <Link key={cat.slug} href={`/blog?category=${cat.slug}`}>
                <Badge
                  variant={activeCategory === cat.slug ? "default" : "secondary"}
                  className="cursor-pointer text-xs hover:bg-brand-50 hover:text-brand-700 transition-colors"
                >
                  {cat.name}
                </Badge>
              </Link>
            ))}
          </div>
          {activeTag && (
            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <span>Showing posts tagged:</span>
              <Badge variant="default" className="text-xs">
                {activeTag}
              </Badge>
              <Link href="/blog" className="text-brand-600 hover:underline text-xs">
                Clear filter
              </Link>
            </div>
          )}
        </Container>
      </section>

      {/* ── Blog Content + Sidebar ── */}
      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-12">
            {/* ── Main Content ── */}
            <div className="min-w-0">
              {/* Featured Posts */}
              {displayFeatured.length > 0 && (
                <div className="mb-10">
                  <h2 className="text-sm font-bold uppercase tracking-widest text-brand-600 mb-5">
                    Featured Article
                  </h2>
                  <div className="grid grid-cols-1 gap-6">
                    {displayFeatured.map((post) => (
                      <BlogCard key={post.slug} post={post} featured />
                    ))}
                  </div>
                </div>
              )}

              {/* All Posts Grid */}
              <div>
                <h2 className="text-sm font-bold uppercase tracking-widest text-brand-600 mb-5">
                  {activeCategory || activeTag ? "Filtered Articles" : "Latest Articles"}
                </h2>
                {regularPosts.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {regularPosts.map((post) => (
                      <BlogCard key={post.slug} post={post} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 rounded-xl border bg-muted/20">
                    <p className="text-muted-foreground text-base mb-3">
                      No articles found for this filter.
                    </p>
                    <Link
                      href="/blog"
                      className="text-brand-600 hover:underline text-sm font-medium"
                    >
                      View all articles
                    </Link>
                  </div>
                )}
              </div>

              {/* Load more notice */}
              {!activeCategory && !activeTag && (
                <div className="text-center mt-10">
                  <p className="text-sm text-muted-foreground">
                    More articles coming soon. Check back regularly for new SEO
                    insights and strategies.
                  </p>
                </div>
              )}
            </div>

            {/* ── Sidebar ── */}
            <div className="hidden lg:block">
              <div className="sticky top-24">
                <BlogSidebar activeCategory={activeCategory} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── CTA ── */}
      <CtaSection
        title="Need Expert SEO Help Right Now?"
        description="Don't wait for the next blog post — get personalized SEO guidance for your business today."
        ctaText="Get a Free Consultation"
        ctaHref="/contact"
        variant="centered"
      />
    </>
  );
}
