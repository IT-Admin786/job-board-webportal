"use client";

import { useQuery } from "@tanstack/react-query";

import {
  getCandidateApplicationDetails,
  getCandidateApplicationSimilarJobs,
} from "@/lib/api";
import {
  CANDIDATE_APPLICATION_DETAILS_QUERY_KEY,
  CANDIDATE_APPLICATION_SIMILAR_JOBS_QUERY_KEY,
} from "@/lib/constants";

/** One of the signed-in candidate's applications, and open jobs similar to it. */
export function useCandidateApplicationDetails(jobApplicationId: string) {
  const { data: response, isPending } = useQuery({
    queryKey: [...CANDIDATE_APPLICATION_DETAILS_QUERY_KEY, jobApplicationId],
    queryFn: () => getCandidateApplicationDetails(jobApplicationId),
  });

  const { data: similarJobsResponse, isPending: isSimilarJobsLoading } =
    useQuery({
      queryKey: [
        ...CANDIDATE_APPLICATION_SIMILAR_JOBS_QUERY_KEY,
        jobApplicationId,
      ],
      queryFn: () => getCandidateApplicationSimilarJobs(jobApplicationId),
    });

  return {
    application: response?.data,
    isLoading: isPending,
    isError: response?.success === false,
    similarJobs: similarJobsResponse?.data ?? [],
    isSimilarJobsLoading,
  };
}
