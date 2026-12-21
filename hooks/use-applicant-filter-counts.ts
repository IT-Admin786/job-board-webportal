"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getEmployerApplicantFilterCounts } from "@/lib/api";
import { ApplicantFilterCountsQueryParams } from "@/lib/types";
import { getApplicantFilterOptionCounts } from "@/lib/utils";

/** Applicants matching the selected filters, and per dropdown option; the last counts stay while new ones load, so labels don't jump. */
export function useApplicantFilterCounts(
  query: ApplicantFilterCountsQueryParams,
  isTyping: boolean,
) {
  const {
    data: response,
    isFetching,
    isError: isRequestError,
  } = useQuery({
    queryKey: ["employer-applications", "filter-counts", query],
    queryFn: () => getEmployerApplicantFilterCounts(query),
    placeholderData: keepPreviousData,
  });

  const isCalculating = isFetching || isTyping;
  const counts = response?.data;
  const isError =
    !isCalculating &&
    (isRequestError || response?.success !== true || counts === undefined);

  return {
    /** Only the first load: later loads keep the last counts. */
    isCountsLoading: response === undefined && isFetching,
    isCalculating,
    isError,
    /** The stage list ignores only the stage filter, so the selected stage's count is the number of matches. */
    matchCount:
      counts?.stage.find(({ value }) => value === query.stage)?.count ?? 0,
    optionCounts:
      counts === undefined ? {} : getApplicantFilterOptionCounts(counts),
  };
}
