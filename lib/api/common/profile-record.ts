import type { z } from "zod";

import { RequestMethod } from "@/lib/types";
import { handleApiError } from "@/lib/utils";
import { api } from "./request";

/** Sends a profile write and parses the saved record. A JSON PUT keeps its `null`s, which clear fields. */
export async function saveProfileRecord<TData>(
  path: string,
  method: RequestMethod.POST | RequestMethod.PUT,
  payload: Record<string, unknown> | FormData,
  schema: z.ZodType<TData>,
): Promise<ApiResponse<TData>> {
  try {
    const response: ApiResponse<unknown> = await api({
      path,
      method,
      body: payload,
      keepNullValues: method === RequestMethod.PUT,
    });

    return {
      ...response,
      data: response.data == null ? undefined : schema.parse(response.data),
    };
  } catch (e) {
    return handleApiError(e);
  }
}
