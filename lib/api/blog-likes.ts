import { RequestMethod } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

export async function likeBlog(blogId: string): Promise<ApiResponse> {
  try {
    return await api({
      path: `/blogs/${blogId}/like`,
      method: RequestMethod.POST,
    });
  } catch (e) {
    return handleApiError(e);
  }
}

export async function unlikeBlog(blogId: string): Promise<ApiResponse> {
  try {
    return await api({
      path: `/blogs/${blogId}/unlike`,
      method: RequestMethod.POST,
    });
  } catch (e) {
    return handleApiError(e);
  }
}
