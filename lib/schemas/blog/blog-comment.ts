import { z } from "zod";

import {
  COMMENT_PHONE_MAX_LENGTH,
  COMMENT_PHONE_MIN_LENGTH,
  NUMERIC_REGEX,
} from "@/lib/constants";
import { descriptionSchema, emailSchema } from "@/lib/schemas/common";

export const blogCommentReplyApiSchema = z.object({
  blogCommentId: z.string(),
  parentCommentId: z.string().nullish(),
  comment: z.string(),
  likeCount: z.number(),
  createdAt: z.string().nullish(),
});

export type ApiBlogCommentReply = z.infer<typeof blogCommentReplyApiSchema>;

export const blogCommentApiSchema = blogCommentReplyApiSchema.extend({
  replies: z.array(blogCommentReplyApiSchema),
});

export type ApiBlogComment = z.infer<typeof blogCommentApiSchema>;

export const blogCommentListApiSchema = z.array(blogCommentApiSchema);

export const blogCommentFormSchema = z.object({
  comment: descriptionSchema({ name: "Comment" }),
  email: emailSchema,
  phone: z
    .string()
    .trim()
    .min(
      COMMENT_PHONE_MIN_LENGTH,
      `Phone must be at least ${COMMENT_PHONE_MIN_LENGTH} digits`,
    )
    .max(
      COMMENT_PHONE_MAX_LENGTH,
      `Phone must be at most ${COMMENT_PHONE_MAX_LENGTH} digits`,
    )
    .regex(NUMERIC_REGEX, "Phone must contain digits only"),
});

export type BlogCommentForm = z.infer<typeof blogCommentFormSchema>;

export const blogCommentFormDefaultValues: BlogCommentForm = {
  comment: "",
  email: "",
  phone: "",
};
