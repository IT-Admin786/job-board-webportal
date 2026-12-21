"use client";

import {
  useQueries,
  useQuery,
  useQueryClient,
  type UseQueryResult,
} from "@tanstack/react-query";
import { isAfter, isValid, parseISO } from "date-fns";
import type { Route } from "next";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  createEmployerApplicantNote,
  getEmployerApplicantDetails,
  getEmployerApplicants,
  getEmployerJob,
  getEmployerJobPerformance,
  updateEmployerApplicantStatus,
} from "@/lib/api";
import {
  APPLICANT_EXPERIENCE_BOUNDS,
  APPLICANT_FILTER_PARAMS,
  APPLICANT_REVIEW_LIST_LIMIT,
  APPLICANT_REVIEW_PARAMS,
  APPLICANT_REVIEW_STAGES,
  APPLICANT_REVIEW_STALE_TIME_MS,
  APPLICANT_SORT_OPTIONS,
  APPLICATIONS_JOB_FILTER_LIMIT,
  DEFAULT_API_ERROR_MESSAGE,
  DEFAULT_APPLICATION_FILTERS,
} from "@/lib/constants";
import {
  ApiApplicant,
  ApiApplicantDetails,
  ApiJobPerformance,
} from "@/lib/schemas";
import {
  ApplicantsQueryParams,
  ApplicationFilters,
  JobApplicationStatusEnum,
  RejectionDetails,
  StatusChangeResult,
  UndoStatusChangeResult,
} from "@/lib/types";
import {
  getApplicantFilterCount,
  getApplicantFilterQuery,
  getEmployerApplicationDetailLink,
  getExperienceFilter,
  getRejectionRemark,
  parseApplicationDateFilter,
  parseBooleanFilter,
  trimToUndefined,
} from "@/lib/utils";

type ReviewParamChanges = Partial<
  Record<
    (typeof APPLICANT_REVIEW_PARAMS)[keyof typeof APPLICANT_REVIEW_PARAMS],
    string | undefined
  >
>;

const APPLICANT_DETAILS_KEY = "employer-applicant-details";

function applyParamChanges(
  current: URLSearchParams,
  changes: ReviewParamChanges,
) {
  const params = new URLSearchParams(current);

  Object.entries(changes).forEach(
    ([key, value]: [string, string | undefined]) => {
      if (value !== undefined && value !== "") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    },
  );

  return params;
}

/** The URL as it is now, not as it was when an async action started. */
function getLiveParams() {
  return new URLSearchParams(window.location.search);
}

function getStageParam(params: URLSearchParams) {
  const stage = params.get(APPLICANT_REVIEW_PARAMS.STAGE);

  return APPLICANT_REVIEW_STAGES.find((reviewStage) => reviewStage === stage);
}

function getDateParam(params: URLSearchParams, key: string) {
  const value = params.get(key);

  return value !== null && isValid(parseISO(value)) ? value : undefined;
}

/** Drops malformed dates and swaps a reversed range, which the backend rejects. */
function getDateRangeParams(params: URLSearchParams) {
  const dateFrom = getDateParam(params, APPLICANT_REVIEW_PARAMS.DATE_FROM);
  const dateTo = getDateParam(params, APPLICANT_REVIEW_PARAMS.DATE_TO);

  return dateFrom !== undefined &&
    dateTo !== undefined &&
    isAfter(parseISO(dateFrom), parseISO(dateTo))
    ? { dateFrom: dateTo, dateTo: dateFrom }
    : { dateFrom, dateTo };
}

function getYearsParam(params: URLSearchParams, key: string) {
  const value = trimToUndefined(params.get(key));
  const years = Number(value);
  const [lowest, highest] = APPLICANT_EXPERIENCE_BOUNDS;

  return value !== undefined &&
    Number.isInteger(years) &&
    years >= lowest &&
    years <= highest
    ? years
    : undefined;
}

/** Drops values outside the slider, swaps a reversed range the backend rejects, and treats the slider's ends as no limit, as the drawer does. */
function getExperienceRangeParams(params: URLSearchParams) {
  const [lowest, highest] = APPLICANT_EXPERIENCE_BOUNDS;
  const min =
    getYearsParam(params, APPLICANT_REVIEW_PARAMS.MIN_EXPERIENCE) ?? lowest;
  const max =
    getYearsParam(params, APPLICANT_REVIEW_PARAMS.MAX_EXPERIENCE) ?? highest;

  return getExperienceFilter(min > max ? [max, min] : [min, max]);
}

function getFilters(params: URLSearchParams): ApplicationFilters {
  const { dateFrom, dateTo } = getDateRangeParams(params);

  return {
    ...DEFAULT_APPLICATION_FILTERS,
    location: params.get(APPLICANT_REVIEW_PARAMS.LOCATION)?.trim() ?? "",
    isAuthorizedToWork: parseBooleanFilter(
      params.get(APPLICANT_REVIEW_PARAMS.WORK_AUTHORIZATION),
    ),
    willingToRelocate: parseBooleanFilter(
      params.get(APPLICANT_REVIEW_PARAMS.RELOCATION),
    ),
    ...getExperienceRangeParams(params),
    currentRole: trimToUndefined(
      params.get(APPLICANT_REVIEW_PARAMS.CURRENT_ROLE),
    ),
    applicationDate: parseApplicationDateFilter(
      params.get(APPLICANT_REVIEW_PARAMS.APPLICATION_DATE),
    ),
    dateFrom: dateFrom !== undefined ? parseISO(dateFrom) : undefined,
    dateTo: dateTo !== undefined ? parseISO(dateTo) : undefined,
  };
}

function getSortOption(value: string | null) {
  return (
    APPLICANT_SORT_OPTIONS.find((option) => option.value === value) ??
    APPLICANT_SORT_OPTIONS[0]
  );
}

function getListQuery(
  params: URLSearchParams,
  jobId: string | undefined,
  defaultStage: JobApplicationStatusEnum,
): ApplicantsQueryParams {
  const sort = getSortOption(params.get(APPLICANT_REVIEW_PARAMS.SORT));

  return {
    jobId,
    stage: getStageParam(params) ?? defaultStage,
    ...getApplicantFilterQuery(getFilters(params)),
    sortBy: sort.sortBy,
    sortOrder: sort.sortOrder,
    limit: String(APPLICANT_REVIEW_LIST_LIMIT),
  };
}

/** Loads every page using `total`; any failed page fails the whole list. */
async function getAllPages<T>(
  getPage: (page: string) => Promise<ApiPaginationResponse<T[]>>,
  limit: number,
): Promise<ApiPaginationResponse<T[]>> {
  const firstPage = await getPage("1");
  const isOnlyPage = (firstPage.data?.length ?? 0) < limit;
  if (!firstPage.success || isOnlyPage) {
    return firstPage;
  }
  if (firstPage.total === undefined) {
    return { success: false, message: DEFAULT_API_ERROR_MESSAGE, data: [] };
  }

  const pageCount = Math.ceil(firstPage.total / limit);
  const remainingPages = await Promise.all(
    Array.from({ length: pageCount - 1 }, (_, index) =>
      getPage(String(index + 2)),
    ),
  );
  const failedPage = remainingPages.find((page) => !page.success);
  if (failedPage !== undefined) {
    return failedPage;
  }

  return {
    ...firstPage,
    data: [firstPage, ...remainingPages].flatMap((page) => page.data ?? []),
  };
}

/** Navigation must reach every applicant in the view, so all pages are loaded. */
async function getAllApplicants(
  query: ApplicantsQueryParams,
): Promise<ApiPaginationResponse<ApiApplicant[]>> {
  const response = await getAllPages(
    (page) => getEmployerApplicants({ ...query, page }),
    APPLICANT_REVIEW_LIST_LIMIT,
  );
  const applicantsById = new Map(
    (response.data ?? []).map((applicant) => [
      applicant.jobApplicationId,
      applicant,
    ]),
  );

  return { ...response, data: [...applicantsById.values()] };
}

/** A failed response is stale at once, so the next read retries it instead of reusing the error. */
function getResponseStaleTime<TResponse extends { success: boolean }>({
  state,
}: {
  state: { data?: TResponse };
}) {
  return state.data?.success === false ? 0 : APPLICANT_REVIEW_STALE_TIME_MS;
}

function getListQueryKey(query: ApplicantsQueryParams) {
  return ["employer-applications", "review", query];
}

function getApplicantDetailsKey(jobApplicationId: string) {
  return [APPLICANT_DETAILS_KEY, jobApplicationId];
}

/** Throws on failure, so a failed refetch keeps the applicant already on screen. */
function getApplicantDetailsQuery(jobApplicationId: string) {
  return {
    queryKey: getApplicantDetailsKey(jobApplicationId),
    queryFn: async () => {
      const response = await getEmployerApplicantDetails(jobApplicationId);
      if (!response.success || response.data == null) {
        throw new Error(String(response.message));
      }

      return response.data;
    },
    retry: false,
  };
}

interface ViewChangeOptions {
  keepsApplicant?: boolean;
}

interface ReviewNavigationInput {
  applicants: ApiApplicant[];
  jobApplicationId: string;
  /** Where the applicant sat in the list before a decision moved them out of it. */
  anchorIndex: number | null;
  isReviewComplete: boolean;
  /** Moving is paused while a decision saves or the list failed to load. */
  isPaused: boolean;
}

/** Where Previous and Next lead, and the neighbours worth prefetching. */
function getReviewNavigation({
  applicants,
  jobApplicationId,
  anchorIndex,
  isReviewComplete,
  isPaused,
}: ReviewNavigationInput) {
  const selectedIndex = applicants.findIndex(
    (applicant) => applicant.jobApplicationId === jobApplicationId,
  );
  const isSelected = selectedIndex >= 0;
  const baseIndex = anchorIndex ?? 0;
  const nextIndex = isSelected ? selectedIndex + 1 : baseIndex;
  const previousIndex = (isSelected ? selectedIndex : baseIndex) - 1;
  const getIdAt = (index: number) =>
    index >= 0 && index < applicants.length
      ? applicants[index].jobApplicationId
      : undefined;

  const canGoPrevious = isReviewComplete
    ? applicants.length > 0
    : isSelected
      ? selectedIndex > 0
      : anchorIndex !== null && baseIndex > 0;
  const canGoNext =
    !isReviewComplete &&
    (isSelected
      ? selectedIndex < applicants.length - 1
      : baseIndex < applicants.length);

  return {
    selectedIndex,
    nextIndex,
    previousIndex,
    hasPrevious: !isPaused && canGoPrevious,
    hasNext: !isPaused && canGoNext,
    neighborIds: [getIdAt(previousIndex), getIdAt(nextIndex)]
      .filter((id) => id !== undefined)
      .join(","),
  };
}

/** Per-stage counts for the tabs and their total, once every count has loaded. */
function getJobContext(
  stageCountQueries: Pick<
    UseQueryResult<ApiPaginationResponse<ApiApplicant[]>>,
    "data" | "isPending"
  >[],
  isJobPending: boolean,
) {
  const totals = stageCountQueries.map(({ data }) => data?.total);
  const stageCounts = Object.fromEntries(
    APPLICANT_REVIEW_STAGES.map((reviewStage, index) => [
      reviewStage,
      totals[index],
    ]),
  ) as Partial<Record<JobApplicationStatusEnum, number>>;
  const isEveryCountLoaded = totals.every((total) => total !== undefined);

  return {
    stageCounts,
    jobApplicantCount: isEveryCountLoaded
      ? totals.reduce((sum, total) => sum + total, 0)
      : undefined,
    isJobContextPending:
      isJobPending || stageCountQueries.some(({ isPending }) => isPending),
  };
}

/** The job list in the "Viewing applications for" switcher. */
function getJobsState(
  jobsResponse: ApiPaginationResponse<ApiJobPerformance[]> | undefined,
  isJobsFetching: boolean,
) {
  const isJobsError = jobsResponse?.success === false;

  return {
    jobs: jobsResponse?.data ?? [],
    isJobsError,
    isJobsRetrying: isJobsError && isJobsFetching,
  };
}

export function useApplicantReview(jobApplicationId: string) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const [isReviewComplete, setIsReviewComplete] = useState(false);
  /** Where the applicant sat in the list before a decision moved them out of it. */
  const [anchorIndex, setAnchorIndex] = useState<number | null>(null);
  const [pendingStatus, setPendingStatus] =
    useState<JobApplicationStatusEnum>();
  /** Async work that finishes after the reviewer has moved on must not navigate. */
  const isMountedRef = useRef(false);
  const latestViewRequestRef = useRef(0);
  /** View changes not in the URL yet, so a quick second change doesn't drop the first. */
  const pendingViewChangesRef = useRef<ReviewParamChanges>({});
  /** A decision made while a new view loads mustn't navigate within the old one. */
  const isViewChangingRef = useRef(false);
  const latestJobSwitchRef = useRef(0);
  /** Toast actions run outside the render, so the saving lock can't rely on state alone. */
  const isSavingStatusRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const {
    data: application,
    isPending: isApplicationPending,
    isError: isApplicationRequestError,
    isFetching: isApplicationFetching,
    refetch: refetchApplication,
  } = useQuery(getApplicantDetailsQuery(jobApplicationId));

  const isApplicationError =
    isApplicationRequestError && application === undefined;
  const jobId = application?.job.jobId;
  const defaultStage = application?.status ?? JobApplicationStatusEnum.APPLIED;
  const listQuery = getListQuery(searchParams, jobId, defaultStage);
  const stage = listQuery.stage ?? defaultStage;
  const hasJob = jobId !== undefined;
  const sort = getSortOption(searchParams.get(APPLICANT_REVIEW_PARAMS.SORT));
  const isAutoAdvance =
    searchParams.get(APPLICANT_REVIEW_PARAMS.AUTO_ADVANCE) !== "false";

  const {
    data: listResponse,
    isPending: isListPending,
    isFetching: isListFetching,
    refetch: refetchList,
  } = useQuery({
    queryKey: getListQueryKey(listQuery),
    queryFn: () => getAllApplicants(listQuery),
    enabled: hasJob,
    staleTime: getResponseStaleTime,
  });

  const stageCountQueries = useQueries({
    queries: APPLICANT_REVIEW_STAGES.map((reviewStage) => ({
      queryKey: ["employer-applications", "review-count", jobId, reviewStage],
      queryFn: () =>
        getEmployerApplicants({ jobId, stage: reviewStage, limit: "1" }),
      enabled: hasJob,
      staleTime: getResponseStaleTime,
    })),
  });

  const { data: jobResponse, isPending: isJobPending } = useQuery({
    queryKey: ["employer-job", jobId, "applicant-review"],
    queryFn: () => getEmployerJob(jobId ?? ""),
    enabled: hasJob,
    staleTime: getResponseStaleTime,
  });

  const {
    data: jobsResponse,
    isFetching: isJobsFetching,
    refetch: refetchJobs,
  } = useQuery({
    queryKey: ["employer-application-job-filter", "applicant-review"],
    queryFn: () =>
      getAllPages(
        (page) =>
          getEmployerJobPerformance({
            page,
            limit: String(APPLICATIONS_JOB_FILTER_LIMIT),
          }),
        APPLICATIONS_JOB_FILTER_LIMIT,
      ),
    staleTime: getResponseStaleTime,
  });

  const applicants = listResponse?.data ?? [];
  const isListError = listResponse?.success === false;
  const { stageCounts, jobApplicantCount, isJobContextPending } = getJobContext(
    stageCountQueries,
    isJobPending,
  );
  const isDeciding = pendingStatus !== undefined;
  const {
    selectedIndex,
    nextIndex,
    previousIndex,
    hasPrevious,
    hasNext,
    neighborIds,
  } = getReviewNavigation({
    applicants,
    jobApplicationId,
    anchorIndex,
    isReviewComplete,
    isPaused: isDeciding || isListError,
  });

  useEffect(() => {
    neighborIds
      .split(",")
      .filter(Boolean)
      .forEach((neighborId) => {
        queryClient
          .query({
            ...getApplicantDetailsQuery(neighborId),
            staleTime: APPLICANT_REVIEW_STALE_TIME_MS,
          })
          .catch(() => undefined);
      });
  }, [neighborIds, queryClient]);

  const filters = getFilters(searchParams);
  const activeFilterCount = getApplicantFilterCount(filters);

  const getHref = useCallback((targetId: string, params: URLSearchParams) => {
    const query = params.toString();

    return `${getEmployerApplicationDetailLink(targetId)}${
      query !== "" ? `?${query}` : ""
    }` as Route;
  }, []);

  /** Keeps the current stage in the URL, so a decision doesn't switch the view. */
  const openApplicant = useCallback(
    (targetId: string, changes: ReviewParamChanges = {}) => {
      if (targetId === jobApplicationId) {
        setIsReviewComplete(false);
        setAnchorIndex(null);
      }
      router.push(
        getHref(
          targetId,
          applyParamChanges(getLiveParams(), {
            [APPLICANT_REVIEW_PARAMS.STAGE]: stage,
            ...changes,
          }),
        ),
      );
    },
    [getHref, jobApplicationId, router, stage],
  );

  /** Applies a new view, and opens its first applicant if this one isn't in it, unless asked to keep it. */
  const changeView = useCallback(
    async (
      changes: ReviewParamChanges,
      { keepsApplicant = false }: ViewChangeOptions = {},
    ) => {
      const requestId = latestViewRequestRef.current + 1;
      latestViewRequestRef.current = requestId;
      const viewChanges = { ...pendingViewChangesRef.current, ...changes };
      pendingViewChangesRef.current = viewChanges;
      const query = getListQuery(
        applyParamChanges(getLiveParams(), viewChanges),
        jobId,
        defaultStage,
      );
      isViewChangingRef.current = true;
      setIsReviewComplete(false);
      setAnchorIndex(null);

      const response = await queryClient
        .query<ApiPaginationResponse<ApiApplicant[]>>({
          queryKey: getListQueryKey(query),
          queryFn: () => getAllApplicants(query),
          staleTime: getResponseStaleTime,
        })
        .finally(() => {
          if (requestId === latestViewRequestRef.current) {
            isViewChangingRef.current = false;
          }
        });
      const isLatestRequest = requestId === latestViewRequestRef.current;
      if (!isLatestRequest || !isMountedRef.current) {
        return;
      }

      pendingViewChangesRef.current = {};
      /** A decision made while this view loaded belongs to the old view, so it mustn't navigate. */
      latestViewRequestRef.current += 1;
      const list = response.data ?? [];
      const isInView = list.some(
        (applicant) => applicant.jobApplicationId === jobApplicationId,
      );
      const targetId =
        keepsApplicant || isInView || list.length === 0
          ? jobApplicationId
          : list[0].jobApplicationId;

      router.replace(
        getHref(targetId, applyParamChanges(getLiveParams(), viewChanges)),
        { scroll: false },
      );
    },
    [defaultStage, getHref, jobApplicationId, jobId, queryClient, router],
  );

  const goToIndex = (index: number) => {
    if (index >= 0 && index < applicants.length) {
      openApplicant(applicants[index].jobApplicationId);
    }
  };

  const goNext = () => {
    if (selectedIndex >= 0 && selectedIndex === applicants.length - 1) {
      setIsReviewComplete(true);
      return;
    }
    goToIndex(nextIndex);
  };

  const goPrevious = () => {
    if (isReviewComplete) {
      goToIndex(applicants.length - 1);
      return;
    }
    goToIndex(previousIndex);
  };

  const restartReview = () => {
    setIsReviewComplete(false);
    if (applicants.length > 0) {
      openApplicant(applicants[0].jobApplicationId);
    }
  };

  /** Opens the newest applicant still to review, or the newest in any stage. */
  const switchJob = async (nextJobId: string) => {
    const requestId = ++latestJobSwitchRef.current;
    const newestQuery: ApplicantsQueryParams = {
      jobId: nextJobId,
      limit: "1",
      sortBy: APPLICANT_SORT_OPTIONS[0].sortBy,
      sortOrder: APPLICANT_SORT_OPTIONS[0].sortOrder,
    };
    const toReview = await getEmployerApplicants({
      ...newestQuery,
      stage: JobApplicationStatusEnum.APPLIED,
    });
    const response =
      toReview.success && (toReview.data?.length ?? 0) === 0
        ? await getEmployerApplicants(newestQuery)
        : toReview;
    if (requestId !== latestJobSwitchRef.current || !isMountedRef.current) {
      return "superseded";
    }
    if (!response.success) {
      return "failed";
    }

    const applicant = response.data?.[0];
    if (applicant === undefined) {
      return "empty";
    }

    const params = applyParamChanges(new URLSearchParams(), {
      [APPLICANT_REVIEW_PARAMS.STAGE]:
        applicant.status ?? JobApplicationStatusEnum.APPLIED,
      [APPLICANT_REVIEW_PARAMS.AUTO_ADVANCE]:
        getLiveParams().get(APPLICANT_REVIEW_PARAMS.AUTO_ADVANCE) === "false"
          ? "false"
          : undefined,
    });
    router.push(getHref(applicant.jobApplicationId, params));
    return "opened";
  };

  const refreshApplicant = (targetId: string) =>
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: getApplicantDetailsKey(targetId),
      }),
      queryClient.invalidateQueries({
        queryKey: ["employer-applicant-activities", targetId],
      }),
      queryClient.invalidateQueries({
        queryKey: ["employer-applicant-notes", targetId],
      }),
      queryClient.invalidateQueries({ queryKey: ["employer-applications"] }),
    ]);

  /** Confirms the saved stage after a failed save; the screen keeps its data if this fails too. */
  const readCurrentStatus = async (targetId: string) => {
    const response = await getEmployerApplicantDetails(targetId);
    if (!response.success || response.data == null) {
      return undefined;
    }

    queryClient.setQueryData(getApplicantDetailsKey(targetId), response.data);
    return response.data.status ?? undefined;
  };

  /** Saves the stage, reading it back if the save fails; refreshes when it changed to something else. */
  const saveStatus = async (
    from: JobApplicationStatusEnum,
    to: JobApplicationStatusEnum,
    rejection?: RejectionDetails,
  ) => {
    const response = await updateEmployerApplicantStatus(jobApplicationId, {
      status: to,
      remark:
        rejection !== undefined ? getRejectionRemark(rejection) : undefined,
    });
    const currentStatus = response.success
      ? to
      : await readCurrentStatus(jobApplicationId);
    const isChangedElsewhere =
      currentStatus !== to &&
      currentStatus !== undefined &&
      currentStatus !== from;

    if (isChangedElsewhere) {
      await refreshApplicant(jobApplicationId);
    }
    return currentStatus;
  };

  /** Returns whether a rejection's team note failed to save. */
  const saveRejectionNote = async (rejection?: RejectionDetails) => {
    const internalNote = trimToUndefined(rejection?.internalNote);
    if (internalNote === undefined) {
      return false;
    }

    const response = await createEmployerApplicantNote(jobApplicationId, {
      note: internalNote,
    });
    return !response.success;
  };

  /** Opens the next applicant once a decision moves this one out of the view, or marks where they were. */
  const advanceAfterDecision = (to: JobApplicationStatusEnum) => {
    if (to === stage) {
      return;
    }

    const position = selectedIndex >= 0 ? selectedIndex : (anchorIndex ?? 0);

    const refreshedList = queryClient.getQueryData<
      ApiPaginationResponse<ApiApplicant[]>
    >(getListQueryKey(listQuery));
    const isRefreshed = refreshedList?.success === true;
    const remaining = (
      isRefreshed ? (refreshedList.data ?? []) : applicants
    ).filter((applicant) => applicant.jobApplicationId !== jobApplicationId);
    const nextApplicant = remaining.at(position) ?? remaining.at(0);
    const isAutoAdvanceNow =
      getLiveParams().get(APPLICANT_REVIEW_PARAMS.AUTO_ADVANCE) !== "false";

    if (isAutoAdvanceNow && nextApplicant !== undefined) {
      openApplicant(nextApplicant.jobApplicationId);
      return;
    }
    setAnchorIndex(position);
    setIsReviewComplete(isAutoAdvanceNow && isRefreshed);
  };

  const changeStatus = async (
    to: JobApplicationStatusEnum,
    rejection?: RejectionDetails,
  ): Promise<StatusChangeResult | "busy" | "unavailable"> => {
    const from = queryClient.getQueryData<ApiApplicantDetails>(
      getApplicantDetailsKey(jobApplicationId),
    )?.status;
    if (from == null) {
      return "unavailable";
    }
    if (isSavingStatusRef.current) {
      return "busy";
    }

    isSavingStatusRef.current = true;
    setPendingStatus(to);
    const viewRequestId = latestViewRequestRef.current;
    const isSameView = () =>
      isMountedRef.current &&
      !isViewChangingRef.current &&
      viewRequestId === latestViewRequestRef.current;

    try {
      const change = { jobApplicationId, from, to, rejection };
      const currentStatus = await saveStatus(from, to, rejection);
      if (currentStatus !== to) {
        return { ...change, isSuccess: false, currentStatus };
      }

      if (isSameView()) {
        router.replace(
          getHref(
            jobApplicationId,
            applyParamChanges(getLiveParams(), {
              [APPLICANT_REVIEW_PARAMS.STAGE]: stage,
            }),
          ),
          { scroll: false },
        );
      }

      const isNoteSaveFailed = await saveRejectionNote(rejection);
      await refreshApplicant(jobApplicationId);
      if (isSameView()) {
        advanceAfterDecision(to);
      }

      return { ...change, isSuccess: true, isNoteSaveFailed };
    } finally {
      isSavingStatusRef.current = false;
      if (isMountedRef.current) {
        setPendingStatus(undefined);
      }
    }
  };

  const undoStatusChange = async ({
    jobApplicationId: targetId,
    from,
    to,
  }: StatusChangeResult): Promise<UndoStatusChangeResult> => {
    if (isSavingStatusRef.current) {
      return { outcome: "busy" };
    }

    isSavingStatusRef.current = true;
    const isCurrentApplicant = targetId === jobApplicationId;
    if (isCurrentApplicant) {
      setPendingStatus(from);
    }
    /** Undo reopens the applicant only if the reviewer is still where they clicked it. */
    const startUrl = window.location.href;

    try {
      const currentStatus = await readCurrentStatus(targetId);
      if (currentStatus !== to) {
        await refreshApplicant(targetId);
        return { outcome: "failed", currentStatus };
      }

      const response = await updateEmployerApplicantStatus(targetId, {
        status: from,
      });
      const restoredStatus = response.success
        ? from
        : await readCurrentStatus(targetId);
      if (restoredStatus !== from) {
        if (restoredStatus !== undefined && restoredStatus !== to) {
          await refreshApplicant(targetId);
        }
        return { outcome: "failed", currentStatus: restoredStatus };
      }

      await refreshApplicant(targetId);
      if (window.location.href === startUrl) {
        openApplicant(targetId, { [APPLICANT_REVIEW_PARAMS.STAGE]: from });
      }
      return { outcome: "undone" };
    } finally {
      isSavingStatusRef.current = false;
      if (isMountedRef.current && isCurrentApplicant) {
        setPendingStatus(undefined);
      }
    }
  };

  /** Only the filters that changed are sent, so a filter change still loading isn't overwritten. */
  const changeFilters = (changes: Partial<ApplicationFilters>) => {
    const query = getApplicantFilterQuery({
      ...DEFAULT_APPLICATION_FILTERS,
      ...changes,
    });
    const viewChanges: ReviewParamChanges = {};

    APPLICANT_FILTER_PARAMS.forEach((param) => {
      if (param in changes) {
        viewChanges[param] = query[param];
      }
    });

    changeView(viewChanges);
  };

  return {
    application,
    isApplicationPending,
    isApplicationError,
    isApplicationRetrying: isApplicationError && isApplicationFetching,
    retryApplication: () => refetchApplication(),
    job: jobResponse?.data?.job,
    ...getJobsState(jobsResponse, isJobsFetching),
    retryJobs: () => refetchJobs(),
    jobApplicantCount,
    isJobContextPending,
    listQuery,
    stage,
    stageCounts,
    setStage: (nextStage: JobApplicationStatusEnum) =>
      changeView({ [APPLICANT_REVIEW_PARAMS.STAGE]: nextStage }),
    sort,
    setSort: (value: string) =>
      changeView({ [APPLICANT_REVIEW_PARAMS.SORT]: value }),
    filters,
    activeFilterCount,
    changeFilters,
    clearFilters: (options?: ViewChangeOptions) =>
      changeView(
        Object.fromEntries(
          APPLICANT_FILTER_PARAMS.map((param) => [param, undefined]),
        ),
        options,
      ),
    applicants,
    isListPending: hasJob && isListPending,
    isListError,
    isListRetrying: isListError && isListFetching,
    retryList: () => refetchList(),
    selectedIndex,
    anchorIndex,
    hasPrevious,
    hasNext,
    goNext,
    goPrevious,
    openApplicant,
    isDeciding,
    isReviewComplete,
    restartReview,
    switchJob,
    isAutoAdvance,
    setAutoAdvance: (value: boolean) =>
      router.replace(
        getHref(
          jobApplicationId,
          applyParamChanges(searchParams, {
            [APPLICANT_REVIEW_PARAMS.AUTO_ADVANCE]: value ? undefined : "false",
          }),
        ),
        { scroll: false },
      ),
    pendingStatus,
    changeStatus,
    undoStatusChange,
  };
}
