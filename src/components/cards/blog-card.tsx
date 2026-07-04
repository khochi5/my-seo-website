import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/lib/types";

interface BlogCardProps {
  post: BlogPost;
  /** Show featured styling — larger card with highlight */
  featured?: boolean;
}

/**
 * BlogCard — Blog post preview card with category badge, date, read time,
 * author, tags, and excerpt. Used on the blog listing page and related sections.
 *
 * Usage:
 *   <BlogCard post={blogPost} />
 *   <BlogCard post={blogPost} featured />
 */
export function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <Card
      className={`group card-hover h-full flex flex-col ${
        featured
          ? "border-brand-200 bg-brand-50/30 shadow-sm"
          : ""
      }`}
    >
      {/* ── Featured label ── */}
      {featured && (
        <div className="px-5 pt-4">
          <Badge className="bg-brand-600 text-white text-xs">
            Featured
          </Badge>
        </div>
      )}

      <CardHeader className={featured ? "pb-2" : undefined}>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary" className="text-xs">
            {post.category}
          </Badge>
        </div>
        <CardTitle
          className={`leading-snug line-clamp-2 group-hover:text-brand-600 transition-colors ${
            featured ? "text-xl md:text-2xl" : "text-lg"
          }`}
        >
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </CardTitle>
        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1 flex-wrap">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </span>
          {post.author && (
            <span className="inline-flex items-center gap-1">
              <User className="h-3 w-3" />
              {post.author.name}
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <CardDescription
          className={`text-sm leading-relaxed ${
            featured ? "line-clamp-4" : "line-clamp-3"
          }`}
        >
          {post.excerpt}
        </CardDescription>
        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {post.tags.slice(0, 3).map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="text-[10px] px-1.5 py-0"
              >
                {tag}
              </Badge>
            ))}
            {post.tags.length > 3 && (
              <span className="text-[10px] text-muted-foreground">
                +{post.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
        >
          Read Article
          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </CardFooter>
    </Card>
  );
}
