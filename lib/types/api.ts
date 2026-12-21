export type Header = {
  headers: Record<string, string>;
  credentials: RequestCredentials | undefined;
};

export enum RequestMethod {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
  PATCH = "PATCH",
}

export type FetchCacheOptions = Pick<RequestInit, "cache" | "next">;

export type RequestOptions<T extends Record<string, unknown> | FormData> = {
  path: string;
  method?: RequestMethod;
  customHeaders?: Record<string, string>;
  unwrapResponse?: boolean;
  body?: T;
  /** Sends `null` values in a JSON body, so the API clears those fields; by default they are dropped. */
  keepNullValues?: boolean;
  query?: Record<string, unknown>;
  fetchOptions?: FetchCacheOptions;
};
