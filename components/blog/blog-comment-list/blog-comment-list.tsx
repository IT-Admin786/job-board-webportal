"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { BlogCommentItem } from "@/components/blog/blog-comment-item";
import { Button, CardHeader } from "@/components/ui";

import { getBlogComments } from "@/lib/api/blog-comments";
import { BLOG_COMMENTS_PAGE_LIMIT } from "@/lib/constants";

interface BlogCommentListProps {
  blogId: string;
}

export function BlogCommentList({ blogId }: BlogCommentListProps) {
  const {
    data,
    isPending,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey: ["blog-comments", blogId],
    queryFn: async ({ pageParam }) => {
      const response = await getBlogComments(blogId, pageParam);

      if (!response.success) {
        throw new Error(String(response.message));
      }

      return response;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPageParam * BLOG_COMMENTS_PAGE_LIMIT < (lastPage.total ?? 0)
        ? lastPageParam + 1
        : undefined,
  });

  const comments = data?.pages.flatMap((page) => page.data ?? []) ?? [];
  const total = data?.pages[0]?.total ?? 0;

  return (
    <section
      aria-labelledby="all-comments-heading"
      className="flex flex-col gap-6"
    >
      <CardHeader id="all-comments-heading" className="text-heading-sm">
        All Comments{total > 0 && ` (${total})`}
      </CardHeader>

      {isPending && (
        <p className="text-body-md text-muted-foreground" role="status">
          Loading comments...
        </p>
      )}

      {isError && (
        <p className="text-body-md text-destructive" role="alert">
          Comments couldn&apos;t be loaded. Refresh the page to try again.
        </p>
      )}

      {!isPending && !isError && comments.length === 0 && (
        <p className="text-body-md text-muted-foreground">
          No comments yet. Start the conversation above.
        </p>
      )}

      {comments.length > 0 && (
        <ul className="flex flex-col gap-6" role="list">
          {comments.map((comment) => (
            <li key={comment.blogCommentId}>
              <BlogCommentItem
                blogId={blogId}
                comment={comment}
                threadCommentId={comment.blogCommentId}
              >
                {comment.replies.length > 0 && (
                  <ul className="mt-2 flex flex-col gap-4" role="list">
                    {comment.replies.map((reply) => (
                      <li key={reply.blogCommentId}>
                        <BlogCommentItem
                          blogId={blogId}
                          comment={reply}
                          threadCommentId={comment.blogCommentId}
                          isReply
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </BlogCommentItem>
            </li>
          ))}
        </ul>
      )}

      {hasNextPage && (
        <Button
          variant="secondary"
          className="self-center"
          loading={isFetchingNextPage}
          onClick={() => fetchNextPage()}
        >
          Load More Comments
        </Button>
      )}
    </section>
  );
}
