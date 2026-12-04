"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import {
    getCandidateApplications,
    getCandidateApplicationStatusCounts,
} from "@/lib/api";
import {
    CANDIDATE_APPLICATION_STATUS_COUNTS_QUERY_KEY,
    CANDIDATE_APPLICATIONS_QUERY_KEY,
    DEFAULT_PAGE_LIMIT,
} from "@/lib/constants";
import { CandidateApplicationTabValue, FilterOptionEnum } from "@/lib/types";

interface UseCandidateApplicationsOptions {
    tab: CandidateApplicationTabValue;
    page: number;
}

/** One page of the signed-in candidate's applications, and the per-status counts for the tabs. */
export function useCandidateApplications({
    tab,
    page,
}: UseCandidateApplicationsOptions) {
    const status = tab === FilterOptionEnum.ALL ? undefined : tab;

    const { data: response, isPending } = useQuery({
        queryKey: [...CANDIDATE_APPLICATIONS_QUERY_KEY, tab, page],
        queryFn: () =>
            getCandidateApplications({
                page: String(page),
                limit: String(DEFAULT_PAGE_LIMIT),
                status,
            }),
        placeholderData: keepPreviousData,
    });

    const { data: countsResponse } = useQuery({
        queryKey: CANDIDATE_APPLICATION_STATUS_COUNTS_QUERY_KEY,
        queryFn: () => getCandidateApplicationStatusCounts(),
    });

    return {
        applications: response?.data ?? [],
        total: response?.total ?? 0,
        counts: countsResponse?.data,
        isLoading: isPending,
        isError: response?.success === false,
    };
}
