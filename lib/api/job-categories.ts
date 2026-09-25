import { ApiJobCategoryList, jobCategoryApiDataSchema } from "@/lib/schemas";
import { handleApiError } from "@/lib/utils";
import { api } from "./common/request";

export async function getJobCategoriesClient(
  query?: BaseApiQueryParams,
): Promise<ApiPaginationResponse<ApiJobCategoryList>> {
  try {
    const response = await api({
      path: "/job-categories",
      query,
    });

    return {
      ...response,
      data: response?.data ? jobCategoryApiDataSchema.parse(response.data) : [],
    };
  } catch (e) {
    return handleApiError(e);
  }
}
