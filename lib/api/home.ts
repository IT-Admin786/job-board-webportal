"use server";

import serverApi from "@/lib/api/common/server-request";
import { ApiGlobalMetrics, globalMetricsApiSchema } from "@/lib/schemas/home";
import { handleApiError } from "@/lib/utils";

export async function getGlobalMetrics(): Promise<
  ApiResponse<ApiGlobalMetrics>
> {
  try {
    const response = await serverApi({ path: "/global/metrics" });

    return {
      ...response,
      data: response?.data
        ? globalMetricsApiSchema.parse(response.data)
        : undefined,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
