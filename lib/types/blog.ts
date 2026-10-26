import { BlogCommentForm } from "@/lib/schemas";

export enum BlogSortByEnum {
  NEWEST = "newest",
  OLDEST = "oldest",
  POPULAR = "popular",
}

export type BlogListQueryParams = BaseApiQueryParams & {
  sortBy?: BlogSortByEnum;
  tagId?: string;
  jobCategoryId?: string;
};

export type CreateBlogCommentPayload = BlogCommentForm & {
  parentCommentId?: string;
};
