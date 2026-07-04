import { Badge } from "@/components/ui/badge";
import type { BlogContentBlock } from "@/lib/types";
import {
  Lightbulb,
  Quote,
  Heading2,
  Heading3,
  Heading4,
  List,
  Image as ImageIcon,
} from "lucide-react";

interface ArticleContentProps {
  blocks: BlogContentBlock[];
}

/**
 * ArticleContent — Renders structured blog content blocks into a
 * beautifully formatted article body with proper typography, spacing,
 * and semantic HTML.
 *
 * Supports: headings, paragraphs, lists, quotes, tips, and images.
 *
 * Usage:
 *   <ArticleContent blocks={post.content} />
 */
export function ArticleContent({ blocks }: ArticleContentProps) {
  return (
    <div className="prose-article">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return <HeadingBlock key={index} block={block} />;

          case "paragraph":
            return (
              <p key={index} className="article-paragraph">
                {block.content}
              </p>
            );

          case "list":
            return <ListBlock key={index} block={block} />;

          case "quote":
            return <QuoteBlock key={index} block={block} />;

          case "tip":
            return <TipBlock key={index} block={block} />;

          case "image":
            return <ImageBlock key={index} block={block} />;

          default:
            return null;
        }
      })}
    </div>
  );
}

// ── Sub-components ──

function HeadingBlock({ block }: { block: BlogContentBlock }) {
  const level = block.level || 2;
  const className = "article-heading";

  switch (level) {
    case 2:
      return <h2 className={className}>{block.content}</h2>;
    case 3:
      return <h3 className="article-heading-h3">{block.content}</h3>;
    case 4:
      return <h4 className="article-heading-h4">{block.content}</h4>;
    default:
      return <h2 className={className}>{block.content}</h2>;
  }
}

function ListBlock({ block }: { block: BlogContentBlock }) {
  return (
    <div className="article-list-wrapper">
      {block.content && (
        <p className="article-list-intro">{block.content}</p>
      )}
      <ul className="article-list">
        {block.items?.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function QuoteBlock({ block }: { block: BlogContentBlock }) {
  return (
    <blockquote className="article-quote">
      <Quote className="h-5 w-5 text-brand-400 shrink-0 mt-0.5" />
      <p>{block.content}</p>
    </blockquote>
  );
}

function TipBlock({ block }: { block: BlogContentBlock }) {
  return (
    <div className="article-tip">
      <div className="flex items-center gap-2 mb-1.5">
        <Lightbulb className="h-4 w-4 text-brand-600" />
        <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
          Pro Tip
        </span>
      </div>
      <p>{block.content}</p>
    </div>
  );
}

function ImageBlock({ block }: { block: BlogContentBlock }) {
  return (
    <figure className="article-image">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={block.src || "/placeholder.jpg"}
        alt={block.alt || ""}
        className="rounded-lg"
      />
      {block.alt && (
        <figcaption className="text-xs text-muted-foreground mt-2 text-center">
          {block.alt}
        </figcaption>
      )}
    </figure>
  );
}
