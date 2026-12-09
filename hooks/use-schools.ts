"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getSchools, getSchoolSummary } from "@/lib/api";
import {
  SCHOOL_PAGE_LIMIT,
  SCHOOL_SUMMARY_QUERY_KEY,
  SCHOOL_SUMMARY_STALE_TIME_MS,
  SCHOOLS_QUERY_KEY,
} from "@/lib/constants";
import type { SchoolFilters } from "@/lib/types";

interface UseSchoolsOptions {
  filters: SchoolFilters;
  page: number;
}

/** One page of listed schools for the filters; keeps the last page on screen while the next loads. */
export function useSchools({ filters, page }: UseSchoolsOptions) {
  const {
    data: response,
    isPending,
    isFetching,
  } = useQuery({
    queryKey: [...SCHOOLS_QUERY_KEY, filters, page],
    queryFn: () =>
      getSchools({
        ...filters,
        address: null,
        page,
        limit: SCHOOL_PAGE_LIMIT,
      }),
    placeholderData: keepPreviousData,
  });

  return {
    schools: response?.data ?? [],
    total: response?.total ?? 0,
    isLoading: isPending,
    isFetching,
    isError: response?.success === false,
  };
}

/** Totals for the listing header; they rarely change. */
export function useSchoolSummary() {
  const { data: response } = useQuery({
    queryKey: SCHOOL_SUMMARY_QUERY_KEY,
    queryFn: getSchoolSummary,
    staleTime: SCHOOL_SUMMARY_STALE_TIME_MS,
  });

  return response?.data;
}
