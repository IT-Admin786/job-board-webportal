import {
  BLOG_CACHE_MAX_AGE_SECONDS,
  BLOG_LIST_CACHE_TAG,
} from "@/lib/constants";
import {
  ApiBlog,
  ApiBlogDetail,
  ApiBlogJobCategoryCount,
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
export async function getBlogs(query?: BlogListQueryParams): Promise<
  ApiPaginationResponse<ApiBlog[]> & {
    jobCategoryCounts: ApiBlogJobCategoryCount[];
  }
> {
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

    const list = response?.data
      ? blogListApiSchema.parse(response.data)
      : undefined;

    return {
      ...response,
      data: list?.blogs ?? [],
      total: list?.total ?? 0,
      jobCategoryCounts: list?.jobCategoryCounts ?? [],
    };
  } catch (e) {
    return { ...handleApiError(e), jobCategoryCounts: [] };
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
