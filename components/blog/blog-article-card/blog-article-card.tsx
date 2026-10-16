import { ArrowRight, Clock } from "lucide-react";

import { ImagePlaceholder } from "@/components/common";
import { Avatar, Badge, Button, Card, CardTitle } from "@/components/ui";

import { BLOG_AUTHOR_NAME } from "@/lib/constants";
import type { BlogArticle } from "@/lib/types";
import { getBlogPostLink } from "@/lib/utils";

interface BlogArticleCardProps {
  article: BlogArticle;
}

export function BlogArticleCard({ article }: BlogArticleCardProps) {
  return (
    <Card
      padded="none"
      interactive
      className="flex h-full flex-col overflow-hidden"
    >
      <ImagePlaceholder
        className="h-44 border-b border-border"
        aria-label={article.title}
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2">
          <Badge tone={article.categoryTone}>{article.category}</Badge>
          <span className="flex items-center gap-1 text-caption text-muted-foreground">
            <Clock size={12} aria-hidden="true" />
            {article.readTimeInMinutes} min read
          </span>
        </div>
        <CardTitle className="line-clamp-2 text-body-md">
          {article.title}
        </CardTitle>
        <p className="line-clamp-2 text-caption text-muted-foreground">
          {article.excerpt}
        </p>
        <ul className="flex flex-wrap gap-1" role="list">
          {article.tags.map((tag) => (
            <li key={tag}>
              <Badge>{tag}</Badge>
            </li>
          ))}
          <li>
            <Badge>+4 more</Badge>
          </li>
        </ul>
        <div className="mt-auto flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5 text-caption text-muted-foreground">
            <Avatar name={BLOG_AUTHOR_NAME} size={20} shape="circle" />
            <span>
              {BLOG_AUTHOR_NAME} · <time>{article.date}</time>
            </span>
          </div>
          <Button
            href={getBlogPostLink(article.slug)}
            variant="link"
            size="sm"
            aria-label={`Read article: ${article.title}`}
            trailingIcon={<ArrowRight size={12} aria-hidden="true" />}
          >
            Read Article
          </Button>
        </div>
      </div>
    </Card>
  );
}
