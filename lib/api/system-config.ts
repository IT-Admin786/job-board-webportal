import {
  configApiSchemaArray,
  type ApiConfig,
} from "@/lib/schemas/system-config";
import { handleApiError } from "@/lib/utils";
import serverApi from "./common/server-request";

export async function getConfig(): Promise<ApiPaginationResponse<ApiConfig[]>> {
  try {
    const response = await serverApi({
      path: "/system-configs",
    });

    const data: ApiConfig[] = response?.data
      ? configApiSchemaArray.parse(response.data)
      : [];

    return {
      ...response,
      data,
    };
  } catch (e) {
    return handleApiError(e);
  }
}
