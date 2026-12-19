"use client";

import { useQuery } from "@tanstack/react-query";

import { getEmployerApplicantLocations } from "@/lib/api";
import { getLocationFilterOptions } from "@/lib/utils";

/** The location filter's options for a job, keeping an applied location selectable. */
export function useApplicantLocations(
  jobId: string | undefined,
  appliedLocation: string,
) {
  const {
    data: response,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["employer-applications", "locations", jobId],
    queryFn: () => getEmployerApplicantLocations(jobId ?? ""),
    enabled: jobId !== undefined,
  });

  return {
    locationOptions: getLocationFilterOptions(
      response?.data ?? [],
      appliedLocation,
    ),
    isLocationsLoading: jobId !== undefined && isPending,
    isLocationsError: isError || response?.success === false,
  };
}
