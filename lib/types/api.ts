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
  query?: Record<string, unknown>;
  fetchOptions?: FetchCacheOptions;
};
