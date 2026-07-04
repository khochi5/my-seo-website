import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { BlogPost } from "@/lib/types";

interface RelatedPostsProps {
  posts: BlogPost[];
  title?: string;
}

/**
 * RelatedPosts — Displays related blog posts at the bottom of a blog article.
 *
 * Uses a 3-column grid of cards with category badges, dates, and read times.
 *
 * Usage:
 *   <RelatedPosts posts={relatedPosts} />
 */
export function RelatedPosts({
  posts,
  title = "Related Articles",
}: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section className="section-padding bg-muted/30 border-t">
      <Container>
        <SectionHeading
          subtitle="Keep Reading"
          title={title}
          description="Explore more expert insights and strategies to grow your organic search presence."
          align="center"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-xl border bg-card p-5 card-hover flex flex-col"
            >
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="secondary" className="text-xs">
                  {post.category}
                </Badge>
              </div>
              <h3 className="text-base font-semibold leading-snug line-clamp-2 group-hover:text-brand-600 transition-colors mb-2">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed flex-1 mb-3">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 transition-colors"
                >
                  Read
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
