"use client";

import { useState, useSyncExternalStore, useTransition } from "react";
import { toast } from "sonner";

import { likeBlog, unlikeBlog } from "@/lib/api";
import {
  DEFAULT_API_ERROR_MESSAGE,
  LIKED_BLOGS_STORAGE_KEY,
} from "@/lib/constants";
import { likedBlogIdsSchema } from "@/lib/schemas";

function getLikedBlogIds() {
  try {
    return likedBlogIdsSchema.parse(
      JSON.parse(localStorage.getItem(LIKED_BLOGS_STORAGE_KEY) ?? "[]"),
    );
  } catch {
    return [];
  }
}

function setLikedBlogIds(blogIds: string[]) {
  localStorage.setItem(LIKED_BLOGS_STORAGE_KEY, JSON.stringify(blogIds));
}

/**
 * The backend revalidates the blog's cached page on every like, so other
 * readers get the new count; this reader's count is updated locally.
 */
export function useBlogLike(blogId: string, initialLikeCount: number) {
  const isLiked = useSyncExternalStore(
    () => () => {},
    () => getLikedBlogIds().includes(blogId),
    () => false,
  );

  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [isPending, startTransition] = useTransition();

  const toggleLike = () =>
    startTransition(async () => {
      const response = await (isLiked ? unlikeBlog(blogId) : likeBlog(blogId));

      if (!response.success) {
        toast.error(response.message || DEFAULT_API_ERROR_MESSAGE);
        return;
      }

      const otherBlogIds = getLikedBlogIds().filter((id) => id !== blogId);
      setLikedBlogIds(isLiked ? otherBlogIds : [...otherBlogIds, blogId]);
      setLikeCount((count) => count + (isLiked ? -1 : 1));
    });

  return { isLiked, likeCount, isPending, toggleLike };
}
