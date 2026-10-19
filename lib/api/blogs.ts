import {
  BLOG_CACHE_MAX_AGE_SECONDS,
  BLOG_LIST_CACHE_TAG,
} from "@/lib/constants";
import {
  ApiBlog,
  ApiBlogDetail,
  blogDetailApiSchema,
  blogListApiSchema,
} from "@/lib/schemas";
import type { BlogListQueryParams } from "@/lib/types";
import { getBlogCacheTag, handleApiError } from "@/lib/utils";
import { publicServerApi } from "./common/server-request";

/**
 * Published blogs. Cached until the revalidate route expires
 * BLOG_LIST_CACHE_TAG, or at most BLOG_CACHE_MAX_AGE_SECONDS as a fallback.
 */
export async function getBlogs(
  query?: BlogListQueryParams,
): Promise<ApiPaginationResponse<ApiBlog[]>> {
  try {
    const response = await publicServerApi({
      path: "/blogs",
      query,
      fetchOptions: {
        cache: "force-cache",
        next: {
          tags: [BLOG_LIST_CACHE_TAG],
          revalidate: BLOG_CACHE_MAX_AGE_SECONDS,
        },
      },
    });

    return {
      ...response,
      data: response?.data ? blogListApiSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}

/**
 * A published blog. Cached until the revalidate route expires its slug's tag,
 * or at most BLOG_CACHE_MAX_AGE_SECONDS as a fallback.
 */
export async function getBlogBySlug(
  slug: string,
): Promise<ApiResponse<ApiBlogDetail>> {
  try {
    const response = await publicServerApi({
      path: `/blogs/${slug}`,
      fetchOptions: {
        cache: "force-cache",
        next: {
          tags: [getBlogCacheTag(slug)],
          revalidate: BLOG_CACHE_MAX_AGE_SECONDS,
        },
      },
    });

    return {
      ...response,
      data: response?.data
        ? blogDetailApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
