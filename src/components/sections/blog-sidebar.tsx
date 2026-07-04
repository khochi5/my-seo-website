"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { blogCategories, getAllTags, getRecentPosts } from "@/data/blog";
import { Calendar, Clock, Rss, Search } from "lucide-react";
import { useState } from "react";

/**
 * BlogSidebar — Sidebar component for the blog listing and post pages.
 *
 * Includes:
 * - Category navigation with active state
 * - Tag cloud
 * - Recent posts list
 * - Newsletter signup
 *
 * Usage:
 *   <BlogSidebar activeCategory="local-seo" />
 */
export function BlogSidebar({ activeCategory }: { activeCategory?: string }) {
  const recentPosts = getRecentPosts(4);
  const allTags = getAllTags();

  return (
    <aside className="space-y-8">
      {/* ── Categories ── */}
      <div className="rounded-xl border bg-card p-5">
        <h3 className="text-sm font-bold uppercase tracking-widest text-brand-600 mb-4">
          Categories
        </h3>
        <nav className="space-y-1">
          <Link
            href="/blog"
            className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
              !activeCategory
                ? "bg-brand-50 text-brand-700 font-medium"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            <span>All Articles</span>
            <span className="text-xs opacity-60">
              {/* Total count would go here */}
            </span>
          </Link>
          {blogCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/blog?category=${cat.slug}`}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                activeCategory === cat.slug
                  ? "bg-brand-50 text-brand-700 font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <span>{cat.name}</span>
              <span className="text-xs opacity-60">{cat.count}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* ── Tags ── */}
      <div className="rounded-xl border bg-card p-5">
        <h3 className="text-sm font-bold uppercase tracking-widest text-brand-600 mb-4">
          Popular Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <Link
              key={tag}
              href={`/blog?tag=${encodeURIComponent(tag)}`}
              className="inline-block"
            >
              <Badge
                variant="secondary"
                className="text-xs hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 transition-colors cursor-pointer"
              >
                {tag}
              </Badge>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Recent Posts ── */}
      <div className="rounded-xl border bg-card p-5">
        <h3 className="text-sm font-bold uppercase tracking-widest text-brand-600 mb-4">
          Recent Posts
        </h3>
        <div className="space-y-4">
          {recentPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block group"
            >
              <h4 className="text-sm font-medium leading-snug line-clamp-2 group-hover:text-brand-600 transition-colors">
                {post.title}
              </h4>
              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readTime}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Newsletter ── */}
      <div className="rounded-xl bg-brand-gradient-subtle border border-brand-100 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Rss className="h-4 w-4 text-brand-600" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-600">
            Newsletter
          </h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          Get the latest SEO insights delivered to your inbox. No spam, ever.
        </p>
        <div className="space-y-2">
          <input
            type="email"
            placeholder="Your email address"
            className="w-full rounded-lg border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
          <button className="w-full rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 transition-colors">
            Subscribe
          </button>
        </div>
      </div>
    </aside>
  );
}
