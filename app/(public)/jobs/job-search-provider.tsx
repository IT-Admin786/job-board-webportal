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
import {
  AllJobFilters,
  JobContractTypeEnum,
  JobLocationTypeEnum,
} from "@/lib/types";
import { safeDateFormat, safeDateParse } from "@/lib/utils";
import { useQueryParams } from "@/hooks";

type JobSearchContextValue = {
  queryParams: AllJobFilters;
  data?: ApiPaginationResponse<ApiJob[]>;
  isLoading?: boolean;
  isFetching?: boolean;
  error?: Error | null;
};

type JobSearchContextType = JobSearchContextValue & {
  setJobSearchParams: (params: AllJobFilters) => void;
  refetchJobList: () => void;
  clearAllFilters: () => void;
};

const JobSearchContext = createContext<JobSearchContextType>({
  queryParams: {},
  isLoading: false,
  setJobSearchParams: () => {},
  refetchJobList: () => {},
  clearAllFilters: () => {},
});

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
  } = useMemo(() => {
    let contractType: JobContractTypeEnum[] | null = [];
    let locationType: JobLocationTypeEnum[] | null = [];
    const contractTypeParam = searchParams.getAll("contractType");
    const locationTypeParam = searchParams.getAll("locationType");
    const radius = searchParams.get("radialDistanceInMiles");

    if (contractTypeParam.length) {
      contractTypeParam.forEach((ct) => {
        const { success, data } = jobContractTypeSchema.safeParse(ct);
        if (success && data && contractType) {
          contractType.push(data);
        }
      });
    }

    if (locationTypeParam.length) {
      locationTypeParam.forEach((ct) => {
        const { success, data } = jobLocationTypeSchema.safeParse(ct);
        if (success && data && locationType) {
          locationType.push(data);
        }
      });
    }

    if (!contractType.length) {
      contractType = null;
    }

    if (!locationType.length) {
      locationType = null;
    }

    const postedDateAfter = searchParams.get("postedDateAfter") ?? null;
    const { data: minSalary } = numberSchema()
      .nullish()
      .safeParse(searchParams.get("minSalary"));
    const { data: maxSalary } = numberSchema()
      .nullish()
      .safeParse(searchParams.get("maxSalary"));

    const { data: payBy } = jobPayByEnumSchema.safeParse(
      searchParams.get("payBy"),
    );
    const { data: sortBy } = jobSortByEnumSchema.safeParse(
      searchParams.get("sortBy"),
    );

    const search = searchParams.get("search") ?? null;
    const jobCategoryId = searchParams.get("jobCategoryId") ?? null;
    const categoryName = searchParams.get("categoryName") ?? null;
    const coordinates = searchParams.get("coordinates") ?? null;
    const address = searchParams.get("address") ?? null;
    return {
      contractType,
      locationType,
      postedDateAfter,
      minSalary,
      maxSalary,
      payBy,
      sortBy,
      radius,
      search,
      jobCategoryId,
      categoryName,
      coordinates,
      address,
    };
  }, [searchParams]);

  const [context, setContext] = useState<JobSearchContextValue>({
    queryParams: {
      search,
      jobCategoryId,
      categoryName,
      coordinates,
      address,
      radialDistanceInMiles: radius ? Number(radius) : null,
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

  const { data, error, refetch, isLoading, isFetching } = useQuery<
    ApiPaginationResponse<ApiJob[]>
  >({
    queryKey: ["jobList"],
    queryFn: async () => {
      return await getJobsClient({
        ...context.queryParams,
        categoryName: null,
        address: null,
        postedDateAfter: context.queryParams.postedDateAfter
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
      setContext((context) => ({
        ...context,
        queryParams: {
          ...context.queryParams,
          ...params,
        },
      }));

      setParamsQuietly(params);
    },
    [setContext, setParamsQuietly],
  );

  const clearAllFilters = useCallback(() => {
    const queryParamsToDelete: Record<string, null> = {};
    setContext((context) => {
      for (const key in context.queryParams) {
        queryParamsToDelete[key] = null;
      }

      return {
        ...context,
        queryParams: {},
      };
    });

    setParamsQuietly(queryParamsToDelete);
  }, [setParamsQuietly]);

  useEffect(() => {
    refetchJobList();
  }, [refetchJobList, context.queryParams]);
  return (
    <JobSearchContext.Provider
      value={{
        ...context,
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
  const context = useContext(JobSearchContext);
  if (!context) {
    throw new Error(
      "useJobSearchContext must be used within a JobSearchProvider",
    );
  }

  return context;
}
