"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { SearchInput } from "@/components/common";

import type { BlogListQueryParams } from "@/lib/types";
import { getBlogListLink } from "@/lib/utils";
import { useDebounce } from "@/hooks";

interface BlogSearchInputProps {
  /** Current list filters; the others are kept while searching. */
  filters: BlogListQueryParams;
}

export function BlogSearchInput({ filters }: BlogSearchInputProps) {
  const router = useRouter();
  const [query, setQuery] = useState(filters.search ?? "");
  const debouncedQuery = useDebounce({ value: query });

  useEffect(() => {
    const search = debouncedQuery.trim();

    if (search === (filters.search ?? "")) return;

    router.replace(
      getBlogListLink({ ...filters, search: search || undefined }),
      { scroll: false },
    );
  }, [debouncedQuery, filters, router]);

  return (
    <div role="search" className="w-full max-w-md">
      <SearchInput
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        isNotEmpty={query.length > 0}
        onClear={() => setQuery("")}
        placeholder="Search articles..."
        aria-label="Search articles"
      />
    </div>
  );
}
