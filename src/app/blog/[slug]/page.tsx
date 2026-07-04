import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, User, ArrowLeft, Tag, Share2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { BreadcrumbNav } from "@/components/layout/breadcrumb-nav";
import { PageHero } from "@/components/sections/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { RelatedPosts } from "@/components/sections/related-posts";
import { BlogSidebar } from "@/components/sections/blog-sidebar";
import { ArticleContent } from "@/components/sections/article-content";
import {
  blogPosts,
  getBlogPostBySlug,
  getBlogSlugs,
  getRelatedPosts,
  blogCategories,
} from "@/data/blog";
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  combineSchemas,
} from "@/lib/schema";

// ── Static Params ──

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

// ── Metadata ──

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found — SEO Expert Pro",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: [...post.tags, post.category],
    alternates: { canonical: `https://seoexpertpro.com/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://seoexpertpro.com/blog/${post.slug}`,
      siteName: "SEO Expert Pro",
      type: "article",
      publishedTime: post.dateISO,
      authors: [post.author.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

// ── Page Component ──

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug, 3);
  const category = blogCategories.find((c) => c.slug === post.categorySlug);

  // Schema.org markup: Article + BreadcrumbList
  const schemaMarkup = combineSchemas(
    generateArticleSchema({
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      datePublished: post.dateISO,
      authorName: post.author.name,
      authorRole: post.author.role,
      section: post.category,
      keywords: post.tags,
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Blog", url: "/blog" },
      { name: post.title },
    ])
  );

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      {/* ── Hero with Breadcrumbs ── */}
      <PageHero
        title={post.title}
        subtitle={post.category}
        breadcrumbs={[
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
        variant="subtle"
      />

      {/* ── Article Layout: Content + Sidebar ── */}
      <section className="section-padding">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 lg:gap-12">
            {/* ── Main Content ── */}
            <article className="min-w-0">
              {/* Article Meta Bar */}
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-8 pb-6 border-b">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {post.readTime} read
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {post.author.name}
                </span>
                <span className="text-brand-600 font-medium">
                  {post.author.role}
                </span>
              </div>

              {/* Article Body */}
              <ArticleContent blocks={post.content} />

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="mt-10 pt-6 border-t">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Tag className="h-4 w-4 text-muted-foreground" />
                    {post.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/blog?tag=${encodeURIComponent(tag)}`}
                      >
                        <Badge
                          variant="secondary"
                          className="text-xs hover:bg-brand-50 hover:text-brand-700 transition-colors cursor-pointer"
                        >
                          {tag}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Author Bio */}
              <div className="mt-8 p-6 rounded-xl bg-muted/30 border flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center shrink-0">
                  <span className="text-brand-700 font-bold text-lg">
                    {post.author.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">
                    {post.author.name}
                  </h4>
                  <p className="text-sm text-brand-600 font-medium mb-2">
                    {post.author.role}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {post.author.name} is a seasoned SEO professional at SEO
                    Expert Pro, specializing in {post.category.toLowerCase()}{" "}
                    strategies that help businesses achieve measurable organic
                    growth. With years of hands-on experience across diverse
                    industries, {post.author.name.split(" ")[0]} brings
                    data-driven insights and practical expertise to every
                    engagement.
                  </p>
                </div>
              </div>

              {/* Share + Back */}
              <div className="mt-8 flex items-center justify-between">
                <Link href="/blog">
                  <Button variant="outline" size="sm">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    All Articles
                  </Button>
                </Link>
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`/blog/${post.slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </a>
                </Button>
              </div>
            </article>

            {/* ── Sidebar ── */}
            <div className="hidden lg:block">
              <div className="sticky top-24">
                <BlogSidebar activeCategory={post.categorySlug} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Related Posts ── */}
      <RelatedPosts posts={relatedPosts} />

      {/* ── CTA ── */}
      <CtaSection
        title="Need Expert SEO Help?"
        description="Apply the strategies from this article with personalized guidance from our team of SEO professionals."
        ctaText="Get a Free Consultation"
        ctaHref="/contact"
        variant="full-width"
      />
    </>
  );
}
