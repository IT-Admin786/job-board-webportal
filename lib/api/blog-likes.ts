import { ApiBlogLike, blogLikeApiSchema } from "@/lib/schemas";
import { RequestMethod } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

export async function likeBlog(
  blogId: string,
): Promise<ApiResponse<ApiBlogLike>> {
  try {
    const response = await api({
      path: `/blogs/${blogId}/like`,
      method: RequestMethod.POST,
    });

    return {
      ...response,
      data: response?.data ? blogLikeApiSchema.parse(response.data) : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}

export async function unlikeBlog(
  blogId: string,
): Promise<ApiResponse<ApiBlogLike>> {
  try {
    const response = await api({
      path: `/blogs/${blogId}/unlike`,
      method: RequestMethod.POST,
    });

    return {
      ...response,
      data: response?.data ? blogLikeApiSchema.parse(response.data) : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
