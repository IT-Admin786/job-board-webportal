import { z } from "zod";

import { uuidSchema } from "@/lib/schemas/common";
import { jobApiSchema } from "@/lib/schemas/jobs/job";
import { jobDetailCategorySchema } from "@/lib/schemas/jobs/job-detail-view";

export const blogAuthorApiSchema = z.object({
  staffId: z.string(),
  firstName: z.string(),
  lastName: z.string().nullish(),
  profileUrl: z.string().nullish(),
});

export type ApiBlogAuthor = z.infer<typeof blogAuthorApiSchema>;

export const media = z.object({
  mediaId: z.string(),
  fileUrl: z.string(),
  mediaType: z.string(),
  mimeType: z.string().nullish(),
  altText: z.string().nullish(),
});

export const blogMediaApiSchema = z.object({
  blogMediaId: z.string(),
  mediaRole: z.string(),
  displayOrder: z.number(),
  media: media,
});

export const blogTagApiSchema = z.object({
  tagId: z.string(),
  name: z.string(),
});

export type ApiBlogTag = z.infer<typeof blogTagApiSchema>;

export const blogApiSchema = z.object({
  blogId: z.string(),
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  excerpt: z.string().nullish(),
  featuredImage: z.string().nullish(),
  metaTitle: z.string().nullish(),
  metaDescription: z.string().nullish(),
  metaKeywords: z.string().nullish(),
  publishedAt: z.string().nullish(),
  likeCount: z.number(),
  commentCount: z.number(),
  author: blogAuthorApiSchema.nullish(),
  categories: z.array(blogTagApiSchema).default([]),
  jobCategoryId: z.string().nullish(),
});

export type ApiBlog = z.infer<typeof blogApiSchema>;

export const blogJobCategoryCountApiSchema = z.object({
  jobCategoryId: z.string(),
  name: z.string(),
  blogCount: z.number(),
});

export type ApiBlogJobCategoryCount = z.infer<
  typeof blogJobCategoryCountApiSchema
>;

export const blogListApiSchema = z.object({
  blogs: z.array(blogApiSchema),
  total: z.number(),
  jobCategoryCounts: z.array(blogJobCategoryCountApiSchema).optional(),
});

export const blogDetailApiSchema = blogApiSchema.extend({
  blogMedia: z.array(blogMediaApiSchema),
  latestJobs: z.array(jobApiSchema).default([]),
  jobCategory: jobDetailCategorySchema.nullish(),
});

export type ApiBlogDetail = z.infer<typeof blogDetailApiSchema>;

export const revalidateBlogBodySchema = z.object({
  slugs: z.array(z.string().trim().min(1)).optional(),
});

/** Blog IDs the reader liked, as stored in localStorage; anything else reads as none. */
export const likedBlogIdsSchema = z
  .array(uuidSchema({ name: "Blog ID" }))
  .catch([]);

/** Response of POST /blogs/:blogId/like and /unlike: the blog's like count after the change. */
export const blogLikeApiSchema = z.object({ likeCount: z.number() });

export type ApiBlogLike = z.infer<typeof blogLikeApiSchema>;
