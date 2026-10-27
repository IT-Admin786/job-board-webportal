"use client";

import { Heart } from "lucide-react";

import { Button } from "@/components/ui";

import { useBlogLike } from "@/hooks";
import { cn, pluralize } from "@/lib/utils";

interface BlogLikeButtonProps {
  blogId: string;
  initialLikeCount: number;
  /** Shown as "<label> (<count>)"; defaults to "<count> Like(s)". */
  label?: string;
  iconSize?: number;
}

export function BlogLikeButton({
  blogId,
  initialLikeCount,
  label,
  iconSize = 16,
}: BlogLikeButtonProps) {
  const { isLiked, likeCount, toggleLike } = useBlogLike(
    blogId,
    initialLikeCount,
  );

  return (
    <Button
      variant="transparent"
      size="sm"
      aria-pressed={isLiked}
      onClick={toggleLike}
      className={cn(
        "",
        isLiked ? "text-primary hover:text-primary-hover" : "hover:text-foreground text-muted-foreground",
      )}
      leadingIcon={
        <Heart
          size={iconSize}
          fill={isLiked ? "currentColor" : "none"}
          aria-hidden="true"
        />
      }
    >
      {label
        ? `${label} (${likeCount})`
        : pluralize({
          length: likeCount,
          singular: "Like",
          plural: "Likes",
          showCount: true,
        })}
    </Button>
  );
}
