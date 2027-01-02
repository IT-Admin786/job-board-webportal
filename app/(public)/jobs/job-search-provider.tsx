"use client";

import { useQuery } from "@tanstack/react-query";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { getJobsClient } from "@/lib/api";
import { DateFormat } from "@/lib/constants";
import {
  ApiJob,
  jobContractTypeSchema,
  jobLocationTypeSchema,
} from "@/lib/schemas";
import { numberSchema } from "@/lib/schemas/common";
import {
  jobPayByEnumSchema,
  jobSortByEnumSchema,
} from "@/lib/schemas/jobs/job-search";
import { AllJobFilters } from "@/lib/types";
import { hasText, safeDateFormat, safeDateParse } from "@/lib/utils";
import { useQueryParams } from "@/hooks";

type JobSearchContextValue = {
  queryParams: AllJobFilters;
  data?: ApiPaginationResponse<ApiJob[]>;
  isLoading?: boolean;
  isFetching?: boolean;
  error?: Error | null;
};

type JobSearchContextType = JobSearchContextValue & {
  /** How many times the filters were cleared, so a form can reset with them. */
  clearCount: number;
  setJobSearchParams: (params: AllJobFilters) => void;
  refetchJobList: () => void;
  clearAllFilters: () => void;
};

const JobSearchContext = createContext<JobSearchContextType>({
  queryParams: {},
  clearCount: 0,
  isLoading: false,
  setJobSearchParams: () => {},
  refetchJobList: () => {},
  clearAllFilters: () => {},
});

function getJobSearchParams(searchParams: URLSearchParams) {
  const contractTypes = searchParams
    .getAll("contractType")
    .map((contractType) => jobContractTypeSchema.safeParse(contractType).data)
    .filter((contractType) => contractType != null);
  const locationTypes = searchParams
    .getAll("locationType")
    .map((locationType) => jobLocationTypeSchema.safeParse(locationType).data)
    .filter((locationType) => locationType != null);

  return {
    contractType: contractTypes.length > 0 ? contractTypes : null,
    locationType: locationTypes.length > 0 ? locationTypes : null,
    postedDateAfter: searchParams.get("postedDateAfter"),
    minSalary: numberSchema().nullish().safeParse(searchParams.get("minSalary"))
      .data,
    maxSalary: numberSchema().nullish().safeParse(searchParams.get("maxSalary"))
      .data,
    payBy: jobPayByEnumSchema.safeParse(searchParams.get("payBy")).data,
    sortBy: jobSortByEnumSchema.safeParse(searchParams.get("sortBy")).data,
    radius: searchParams.get("radialDistanceInMiles"),
    search: searchParams.get("search"),
    jobCategoryId: searchParams.get("jobCategoryId"),
    categoryName: searchParams.get("categoryName"),
    coordinates: searchParams.get("coordinates"),
    address: searchParams.get("address"),
  };
}

type JobSearchProviderProps = {
  children: React.ReactNode;
};
export function JobSearchProvider({ children }: JobSearchProviderProps) {
  const { searchParams, setParamsQuietly } = useQueryParams();

  const {
    contractType,
    locationType,
    postedDateAfter,
    payBy,
    sortBy,
    minSalary,
    maxSalary,
    radius,
    search,
    jobCategoryId,
    categoryName,
    coordinates,
    address,
  } = useMemo(() => getJobSearchParams(searchParams), [searchParams]);

  const [context, setContext] = useState<JobSearchContextValue>({
    queryParams: {
      search,
      jobCategoryId,
      categoryName,
      coordinates,
      address,
      radialDistanceInMiles: hasText(radius) ? Number(radius) : null,
      postedDateAfter: safeDateParse(postedDateAfter, DateFormat.DATE_IN_Y_M_D),
      payBy,
      sortBy,
      minSalary,
      maxSalary,
      contractType,
      locationType,
      limit: 10,
    },
  });

  const [clearCount, setClearCount] = useState(0);

  const { data, error, refetch, isLoading, isFetching } = useQuery<
    ApiPaginationResponse<ApiJob[]>
  >({
    queryKey: ["jobList"],
    queryFn: async () => {
      return await getJobsClient({
        ...context.queryParams,
        categoryName: null,
        address: null,
        postedDateAfter:
          context.queryParams.postedDateAfter != null
            ? safeDateFormat(
                context.queryParams.postedDateAfter,
                DateFormat.DATE_IN_Y_M_D,
                null,
              )
            : null,
      });
    },
  });

  const refetchJobList = useCallback(() => {
    refetch();
  }, [refetch]);

  const setJobSearchParams = useCallback(
    (params: AllJobFilters) => {
      setContext((currentContext) => ({
        ...currentContext,
        queryParams: {
          ...currentContext.queryParams,
          ...params,
        },
      }));

      setParamsQuietly(params);
    },
    [setContext, setParamsQuietly],
  );

  const clearAllFilters = useCallback(() => {
    const queryParamsToDelete = Object.fromEntries(
      Object.keys(context.queryParams).map((key) => [key, null]),
    );

    setContext((currentContext) => ({ ...currentContext, queryParams: {} }));
    setClearCount((count) => count + 1);
    setParamsQuietly(queryParamsToDelete);
  }, [context.queryParams, setParamsQuietly]);

  useEffect(() => {
    refetchJobList();
  }, [refetchJobList, context.queryParams]);
  return (
    <JobSearchContext.Provider
      value={{
        ...context,
        clearCount,
        setJobSearchParams,
        refetchJobList,
        isLoading,
        isFetching,
        data,
        error,
        clearAllFilters,
      }}
    >
      {children}
    </JobSearchContext.Provider>
  );
}

export function useJobSearchContext() {
  return useContext(JobSearchContext);
}
