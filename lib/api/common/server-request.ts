"use server";

import { cookies } from "next/headers";

import { RequestMethod, RequestOptions } from "@/lib/types";
import { debugLog } from "@/lib/utils";
import { env } from "@/env";
import { customFetch } from "./request";
import getHeaders from "./headers";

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

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("Authentication");
  return true;
}
