import {
  FetchCacheOptions,
  Header,
  RequestMethod,
  RequestOptions,
} from "@/lib/types";
import { createQueryParams, debugLog } from "@/lib/utils";
import { filterNullishFromRecord } from "@/lib/utils/validation";
import { env } from "@/env";

export async function customFetch(
  apiUrl: string,
  apiVer: string,
  path: string,
  method: string,
  body?: Record<string, unknown> | FormData,
  headers?: Header,
  query?: Record<string, unknown>,
  fetchOptions?: FetchCacheOptions,
) {
  const queryParams = createQueryParams(query);

  const url = new URL(`${apiUrl}/${apiVer}${path}?${queryParams.toString()}`);

  const isBodyFormData = body instanceof FormData;
  return fetch(url, {
    method: method,
    ...headers,
    ...fetchOptions,
    credentials: "include",
    body: isBodyFormData
      ? body
      : body
        ? JSON.stringify(filterNullishFromRecord(body))
        : undefined,
  });
}

export async function api<TBody extends Record<string, unknown> | FormData>({
  path,
  method = RequestMethod.GET,
  unwrapResponse = true,
  body,
  query,
  customHeaders,
}: RequestOptions<TBody>) {
  const { NEXT_PUBLIC_API_URL, NEXT_PUBLIC_API_VER } = env;
  try {
    const headers: Header = {
      headers:
        body instanceof FormData
          ? {}
          : {
              "Content-Type": "application/json",
            },
      credentials: "include",
      ...customHeaders,
    };

    const response = await customFetch(
      NEXT_PUBLIC_API_URL,
      NEXT_PUBLIC_API_VER,
      path,
      method,
      body,
      headers,
      query,
    );

    if (unwrapResponse) {
      return await response.json();
    }

    return response;
  } catch (error) {
    debugLog.info(error);
    throw error;
  }
}
