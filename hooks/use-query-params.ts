import type { Route } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { createQueryParams } from "@/lib/utils";

export function useQueryParams<T extends Record<string, unknown>>() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const navigate = (path: string, query: URLSearchParams) => {
    const search = query.toString().replaceAll("%2C", ",");
    router.push(`${path}${search ? `?${search}` : ""}` as Route);
  };

  const returnObj = {
    searchParams,
    setParams(params: T, path: string = pathname) {
      navigate(path, createQueryParams(params, searchParams));
    },
    setParamsQuietly(params: T) {
      if (typeof window === "undefined") return;
      const query = createQueryParams(params, searchParams).toString();
      const newUrl = `${pathname}${query ? `?${query}` : ""}`;

      window.history.replaceState(null, "", newUrl);
    },
    removeParams(key: string) {
      const query = new URLSearchParams(searchParams);
      query.delete(key);
      navigate(pathname, query);
    },
  };
  return returnObj;
}
