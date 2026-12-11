"use server";

import { cookies } from "next/headers";

import { RequestMethod, RequestOptions } from "@/lib/types";
import { debugLog } from "@/lib/utils";
import { env } from "@/env";
import getHeaders from "./headers";
import { customFetch } from "./request";

export default async function serverApi<TBody extends Record<string, unknown>>({
  path,
  method = RequestMethod.GET,
  customHeaders,
  unwrapResponse = true,
  body,
  query,
}: RequestOptions<TBody>) {
  const { API_URL, API_VER } = env;

  try {
    const headers = await getHeaders(customHeaders);
    const response = await customFetch(
      API_URL,
      API_VER,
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

/**
 * Server fetch for public, cacheable data. It skips the auth cookie on purpose:
 * reading cookies would make every page using it dynamic, so its HTML could
 * never be cached and revalidated on demand.
 */
export async function publicServerApi({
  path,
  query,
  fetchOptions,
  unwrapResponse = true,
}: Pick<
  RequestOptions<never>,
  "path" | "query" | "fetchOptions" | "unwrapResponse"
>) {
  const { API_URL, API_VER } = env;

  try {
    const response = await customFetch(
      API_URL,
      API_VER,
      path,
      RequestMethod.GET,
      undefined,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: undefined,
      },
      query,
      fetchOptions,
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

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("Authentication");
  return true;
}
