"use client";

import type { Route } from "next";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { SearchInput } from "@/components/common";

import { useDebounce } from "@/hooks";

/** Writes the debounced query to the URL's `search` param, keeping the others. */
export function EmployerSearchInput() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentSearch = searchParams.get("search") ?? "";
  const [query, setQuery] = useState(currentSearch);
  const debouncedQuery = useDebounce({ value: query });

  useEffect(() => {
    const search = debouncedQuery.trim();

    if (search === currentSearch) return;

    const params = new URLSearchParams(searchParams);
    if (search) params.set("search", search);
    else params.delete("search");

    const queryString = params.toString();
    router.replace(
      `${pathname}${queryString ? `?${queryString}` : ""}` as Route,
      { scroll: false },
    );
  }, [debouncedQuery, currentSearch, pathname, router, searchParams]);

  return (
    <div role="search" className="hidden w-72 md:block">
      <SearchInput
        type="text"
        enterKeyHint="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        isNotEmpty={query.length > 0}
        onClear={() => setQuery("")}
        placeholder="Search jobs, applicants..."
        aria-label="Search jobs and applicants"
      />
    </div>
  );
}
