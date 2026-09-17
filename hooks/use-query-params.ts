"use client";

import type { Route } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface SetParamsOptions {
  /** Target path to navigate to. Defaults to the current route (in-place update). */
  path?: string;
  /** Use router.push (adds a history entry) instead of the default router.replace. */
  push?: boolean;
}

/** Adapted from job-board-admin-webportal's useQueryParams: adds cross-route navigation (path/push) and keeps commas literal in the URL instead of percent-encoded. */
export function useQueryParams<T extends Record<string, string>>() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const buildQueryString = (params: T) => {
    const query = new URLSearchParams(searchParams);

    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        query.set(key, value);
      } else {
        query.delete(key);
      }
    });

    return query.toString().replaceAll("%2C", ",");
  };

  return {
    searchParams,
    setParams(params: T, options?: SetParamsOptions) {
      const query = buildQueryString(params);
      const target = `${options?.path ?? pathname}${query ? `?${query}` : ""}`;

      if (options?.push) {
        router.push(target as Route);
      } else {
        router.replace(target as Route);
      }
    },
    removeParams(key: string) {
      const query = new URLSearchParams(searchParams);
      query.delete(key);
      router.replace(`${pathname}?${query.toString()}` as Route);
    },
  };
}
