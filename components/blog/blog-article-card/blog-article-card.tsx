import { format, isValid, parseISO } from "date-fns";
import { ArrowRight, Clock } from "lucide-react";
import Image from "next/image";

import { ImagePlaceholder } from "@/components/common";
import { Avatar, Button, Card, CardTitle } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import type { ApiBlog } from "@/lib/schemas";
import {
  getBlogPostLink,
  getFullName,
  getReadTimeInMinutes,
} from "@/lib/utils";

interface BlogArticleCardProps {
  blog: ApiBlog;
}

export function BlogArticleCard({ blog }: BlogArticleCardProps) {
  const authorName = getFullName(blog?.author?.firstName ?? "", blog.author?.lastName);
  const publishedDate = blog.publishedAt ? parseISO(blog.publishedAt) : null;

  return (
    <Card
      padded="none"
      interactive
      className="flex h-full flex-col overflow-hidden"
    >
      {blog.featuredImage ? (
        <Image
          src={blog.featuredImage}
          alt={blog.title}
          width={640}
          height={176}
          unoptimized
          className="h-44 w-full border-b border-border object-cover"
        />
      ) : (
        <ImagePlaceholder
          className="h-44 border-b border-border"
          aria-label={blog.title}
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="flex items-center gap-1 text-caption text-muted-foreground">
          <Clock size={12} aria-hidden="true" />
          {getReadTimeInMinutes(blog.content)} min read
        </span>
        <CardTitle className="line-clamp-2 text-body-md">
          {blog.title}
        </CardTitle>
        {blog.excerpt && (
          <p className="line-clamp-2 text-caption text-muted-foreground">
            {blog.excerpt}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5 text-caption text-muted-foreground">
            {authorName && (
              <Avatar name={authorName} size={20} shape="circle" />
            )}
            <span>
              {authorName}
              {publishedDate && isValid(publishedDate) && (
                <>
                  {authorName && " · "}
                  <time dateTime={blog.publishedAt ?? undefined}>
                    {format(publishedDate, DateFormat.LONG_DATE)}
                  </time>
                </>
              )}
            </span>
          </div>
          <Button
            href={getBlogPostLink(blog.slug)}
            variant="link"
            size="sm"
            aria-label={`Read article: ${blog.title}`}
            trailingIcon={<ArrowRight size={12} aria-hidden="true" />}
          >
            Read Article
          </Button>
        </div>
      </div>
    </Card>
  );
}
