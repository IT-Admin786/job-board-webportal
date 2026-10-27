"use client";

import { useSyncExternalStore } from "react";
import { toast } from "sonner";

import { likeBlog, unlikeBlog } from "@/lib/api/blog-likes";
import {
  DEFAULT_API_ERROR_MESSAGE,
  LIKED_BLOGS_STORAGE_KEY,
} from "@/lib/constants";
import { likedBlogIdsSchema } from "@/lib/schemas";
import { debugLog } from "@/lib/utils";

const listeners = new Set<() => void>();
/** Likes added (+1) or removed (-1) this session, since the server-rendered count is cached. */
const likeCountDeltas = new Map<string, number>();
const pendingBlogIds = new Set<string>();

function getLikedBlogIds() {
  try {
    const stored = localStorage.getItem(LIKED_BLOGS_STORAGE_KEY) ?? "[]";
    return likedBlogIdsSchema.parse(JSON.parse(stored));
  } catch (error) {
    debugLog.warn("Could not read liked blogs", error);
    return [];
  }
}

function setBlogLiked(blogId: string, isLiked: boolean) {
  const otherBlogIds = getLikedBlogIds().filter((id) => id !== blogId);
  const likedBlogIds = isLiked ? [...otherBlogIds, blogId] : otherBlogIds;

  try {
    localStorage.setItem(LIKED_BLOGS_STORAGE_KEY, JSON.stringify(likedBlogIds));
  } catch (error) {
    debugLog.warn("Could not save liked blogs", error);
  }

  const delta = likeCountDeltas.get(blogId) ?? 0;
  likeCountDeltas.set(blogId, delta + (isLiked ? 1 : -1));
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/**
 * Anonymous like state for a blog. Whether the reader liked it is kept in
 * localStorage, so clearing storage lets them like it again.
 */
export function useBlogLike(blogId: string, initialLikeCount: number) {
  const isLiked = useSyncExternalStore(
    subscribe,
    () => getLikedBlogIds().includes(blogId),
    () => false,
  );
  const likeCountDelta = useSyncExternalStore(
    subscribe,
    () => likeCountDeltas.get(blogId) ?? 0,
    () => 0,
  );

  const toggleLike = async () => {
    if (pendingBlogIds.has(blogId)) return;

    pendingBlogIds.add(blogId);
    setBlogLiked(blogId, !isLiked);

    const response = await (isLiked ? unlikeBlog(blogId) : likeBlog(blogId));
    pendingBlogIds.delete(blogId);

    if (!response.success) {
      setBlogLiked(blogId, isLiked);
      toast.error(response.message || DEFAULT_API_ERROR_MESSAGE);
    }
  };

  return {
    isLiked,
    likeCount: Math.max(0, initialLikeCount + likeCountDelta),
    toggleLike,
  };
}
