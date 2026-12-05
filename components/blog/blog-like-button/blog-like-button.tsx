"use client";

import { Heart } from "lucide-react";

import { useBlogLikeContext } from "@/components/context/blog-like-provider";
import { Button } from "@/components/ui";

import { cn, pluralize } from "@/lib/utils";

interface BlogLikeButtonProps {
  /** Shown as "<label> (<count>)" until liked; otherwise "<count> Like(s)". */
  label?: string;
  iconSize?: number;
}

export function BlogLikeButton({ label, iconSize = 16 }: BlogLikeButtonProps) {
  const { isLiked, likeCount, isPending, toggleLike } = useBlogLikeContext();

  return (
    <Button
      variant="transparent"
      size="sm"
      aria-pressed={isLiked}
      disabled={isPending}
      onClick={toggleLike}
      className={cn(
        "",
        isLiked
          ? "text-primary hover:text-primary-hover"
          : "hover:text-foreground text-muted-foreground",
      )}
      leadingIcon={
        <Heart
          size={iconSize}
          fill={isLiked ? "currentColor" : "none"}
          aria-hidden="true"
        />
      }
    >
      {label && !isLiked
        ? `${label} (${likeCount})`
        : pluralize({
            length: likeCount,
            singular: "Like",
            plural: "Likes",
            empty: "Like",
            showCount: true,
          })}
    </Button>
  );
}
