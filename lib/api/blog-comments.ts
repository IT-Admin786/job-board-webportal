import { BLOG_COMMENTS_PAGE_LIMIT } from "@/lib/constants";
import {
  ApiBlogComment,
  BlogCommentForm,
  blogCommentListApiSchema,
} from "@/lib/schemas";
import { RequestMethod } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

export type CreateBlogCommentPayload = BlogCommentForm & {
  parentCommentId?: string;
};

/** Approved comments of a published blog, each with its approved replies. */
export async function getBlogComments(
  blogId: string,
  page: number,
  limit: number = BLOG_COMMENTS_PAGE_LIMIT,
): Promise<ApiPaginationResponse<ApiBlogComment[]>> {
  try {
    const response = await api({
      path: `/blogs/${blogId}/comments`,
      query: { page: String(page), limit: String(limit) },
    });

    return {
      ...response,
      data: response?.data ? blogCommentListApiSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/** Posts a comment, or a reply when parentCommentId is set. It stays pending until an admin approves it. */
export async function createBlogComment(
  blogId: string,
  payload: CreateBlogCommentPayload,
): Promise<ApiResponse> {
  try {
    return await api({
      path: `/blogs/${blogId}/comments`,
      method: RequestMethod.POST,
      body: payload,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
