import { z } from "zod";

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
});

export type ApiBlog = z.infer<typeof blogApiSchema>;

export const blogListApiSchema = z.array(blogApiSchema);

export const blogDetailApiSchema = blogApiSchema.extend({
  blogMedia: z.array(blogMediaApiSchema),
});

export type ApiBlogDetail = z.infer<typeof blogDetailApiSchema>;

export const revalidateBlogBodySchema = z.object({
  slug: z.string().trim().min(1).optional(),
});
