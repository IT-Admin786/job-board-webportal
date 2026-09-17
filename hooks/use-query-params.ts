import type { Route } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useQueryParams<T extends Record<string, string>>() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const navigate = (path: string, query: URLSearchParams) => {
    const search = query.toString().replaceAll("%2C", ",");
    router.push(`${path}${search ? `?${search}` : ""}` as Route);
  };

  return {
    searchParams,
    setParams(params: T, path: string = pathname) {
      const query = new URLSearchParams(searchParams);

      Object.entries(params).forEach(([key, value]) => {
        if (value) {
          query.set(key, value);
        } else {
          query.delete(key);
        }
      });

      navigate(path, query);
    },
    removeParams(key: string) {
      const query = new URLSearchParams(searchParams);
      query.delete(key);
      navigate(pathname, query);
    },
  };
}
