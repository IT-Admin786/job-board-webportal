"use client";

import { createContext, ReactNode, useContext } from "react";

import { useBlogLike } from "@/hooks/use-blog-like";

const BlogLikeContext = createContext<ReturnType<typeof useBlogLike> | null>(
  null,
);

interface BlogLikeProviderProps {
  blogId: string;
  likeCount: number;
  children: ReactNode;
}

/** Shares one like state between the like buttons of a blog page. */
export function BlogLikeProvider({
  blogId,
  likeCount,
  children,
}: BlogLikeProviderProps) {
  return (
    <BlogLikeContext value={useBlogLike(blogId, likeCount)}>
      {children}
    </BlogLikeContext>
  );
}

export function useBlogLikeContext() {
  const blogLike = useContext(BlogLikeContext);

  if (!blogLike) throw new Error("BlogLikeProvider not found");

  return blogLike;
}
