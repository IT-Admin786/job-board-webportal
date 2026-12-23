import {
  EMPLOYER_API_PATH_PREFIX,
  PATHS,
  UNAUTHORIZED_STATUS_CODE,
} from "@/lib/constants";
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
  keepNullValues = false,
) {
  const queryParams = createQueryParams(query);

  const url = new URL(`${apiUrl}/${apiVer}${path}?${queryParams.toString()}`);

  const isBodyFormData = body instanceof FormData;
  const response = await fetch(url, {
    method: method,
    ...headers,
    ...fetchOptions,
    credentials: "include",
    body:
      isBodyFormData || body === undefined
        ? body
        : JSON.stringify(keepNullValues ? body : filterNullishFromRecord(body)),
  });

  if (
    response.status === UNAUTHORIZED_STATUS_CODE &&
    typeof window !== "undefined" &&
    path.startsWith(EMPLOYER_API_PATH_PREFIX)
  ) {
    window.location.replace(PATHS.EMPLOYER.SIGN_IN);
  }

  return response;
}

export async function api<TBody extends Record<string, unknown> | FormData>({
  path,
  method = RequestMethod.GET,
  unwrapResponse = true,
  body,
  keepNullValues,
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
      undefined,
      keepNullValues,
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
