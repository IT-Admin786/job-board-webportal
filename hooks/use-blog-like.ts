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
 * The like count always comes from the backend: the server-rendered value on
 * load, then the count returned by the like/unlike API.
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
      if (response.data) setLikeCount(response.data.likeCount);
    });

  return { isLiked, likeCount, isPending, toggleLike };
}
