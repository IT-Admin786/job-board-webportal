"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getSchoolJobs, getSchools, getSchoolSummary } from "@/lib/api";
import {
    SCHOOL_JOBS_PAGE_LIMIT,
    SCHOOL_JOBS_QUERY_KEY,
    SCHOOL_PAGE_LIMIT,
    SCHOOL_SUMMARY_QUERY_KEY,
    SCHOOL_SUMMARY_STALE_TIME_MS,
    SCHOOLS_QUERY_KEY,
} from "@/lib/constants";
import type { ApiJob } from "@/lib/schemas";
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

interface UseSchoolJobsOptions {
    schoolId: string;
    page: number;
    /** The first page, rendered on the server. */
    initialPage: ApiPaginationResponse<ApiJob[]>;
}

/** A page of a school's open jobs; page 1 starts from the server-rendered one. */
export function useSchoolJobs({
    schoolId,
    page,
    initialPage,
}: UseSchoolJobsOptions) {
    const {
        data: response,
        isPending,
        isPlaceholderData,
    } = useQuery({
        queryKey: [...SCHOOL_JOBS_QUERY_KEY, schoolId, page],
        queryFn: () =>
            getSchoolJobs({ schoolId, page, limit: SCHOOL_JOBS_PAGE_LIMIT }),
        initialData: page === 1 ? initialPage : undefined,
        placeholderData: keepPreviousData,
    });

    return {
        jobs: response?.data ?? [],
        total: response?.total ?? initialPage.total ?? 0,
        isLoading: isPending,
        isChangingPage: isPlaceholderData,
        isError: response?.success === false,
    };
}
