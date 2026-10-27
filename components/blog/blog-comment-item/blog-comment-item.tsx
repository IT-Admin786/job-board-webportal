"use client";

import { formatDistanceToNow, isValid, parseISO } from "date-fns";
import { MessageSquare } from "lucide-react";
import { ReactNode, useState } from "react";

import { BlogCommentForm } from "@/components/blog/blog-comment-form";
import { Avatar, Button } from "@/components/ui";

import { BLOG_COMMENT_AUTHOR_LABEL } from "@/lib/constants";
import type { ApiBlogCommentReply } from "@/lib/schemas";
import { cn } from "@/lib/utils";

interface BlogCommentItemProps {
  blogId: string;
  comment: ApiBlogCommentReply;
  /** Top-level comment of this thread; replies to a reply are attached here, since replies are one level deep. */
  threadCommentId: string;
  isReply?: boolean;
  children?: ReactNode;
}

export function BlogCommentItem({
  blogId,
  comment,
  threadCommentId,
  isReply = false,
  children,
}: BlogCommentItemProps) {
  const [isReplying, setIsReplying] = useState(false);
  const postedAt = comment.createdAt ? parseISO(comment.createdAt) : null;

  return (
    <article
      className={cn("flex gap-3", isReply && "border-l border-border pl-4")}
      aria-label={isReply ? "Reply" : "Comment"}
    >
      <Avatar
        name={BLOG_COMMENT_AUTHOR_LABEL}
        size={isReply ? 28 : 36}
        shape="circle"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-body-sm font-semibold text-foreground">
            {BLOG_COMMENT_AUTHOR_LABEL}
          </span>
          {postedAt && isValid(postedAt) && (
            <time
              dateTime={comment.createdAt ?? undefined}
              className="text-caption text-muted-foreground"
            >
              {formatDistanceToNow(postedAt, { addSuffix: true })}
            </time>
          )}
        </div>
        <p className="whitespace-pre-line break-words text-body-md text-foreground">
          {comment.comment}
        </p>
        <div>
          <Button
            variant="transparent"
            size="sm"
            className="px-0 text-muted-foreground hover:text-foreground"
            leadingIcon={<MessageSquare size={14} aria-hidden="true" />}
            aria-expanded={isReplying}
            onClick={() => setIsReplying((current) => !current)}
          >
            Reply
          </Button>
        </div>
        {isReplying && (
          <BlogCommentForm
            blogId={blogId}
            parentCommentId={threadCommentId}
            onCancel={() => setIsReplying(false)}
            onSubmitted={() => setIsReplying(false)}
          />
        )}
        {children}
      </div>
    </article>
  );
}
