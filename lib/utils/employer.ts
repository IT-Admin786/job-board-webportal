import type { Route } from "next";

import {
  ANY_FILTER_LABEL,
  ANY_FILTER_OPTION,
  APPLICANT_ACTIVITY_DISPLAY,
  APPLICANT_EXPERIENCE_BOUNDS,
  APPLICANT_NAME_FALLBACK,
  APPLICANT_STATUS_CHANGE_DISPLAY,
  CUSTOM_DATE_RANGE_OPTION,
  DateFormat,
  DEFAULT_EMPLOYER_JOB_FILTERS,
  EMPLOYER_JOB_SORT_OPTIONS,
  FALLBACK_VALUE,
  MATCH_SCORE_THRESHOLDS,
  PATHS,
  REJECTION_REMARK_SEPARATOR,
} from "@/lib/constants";
import {
  ApiApplicant,
  ApiApplicantActivity,
  ApiApplicantCertification,
  ApiApplicantFilterCounts,
  ApiApplicantLocation,
  ApiJobPerformance,
  ApiScreeningQuestion,
  jobStatusSchema,
} from "@/lib/schemas";
import {
  ApplicantActivityDisplay,
  ApplicantFilterDraft,
  ApplicantFilterOptionCounts,
  ApplicantsQueryParams,
  ApplicationDateFilterEnum,
  ApplicationFilters,
  BooleanQueryParam,
  EmployerJobsSearchState,
  JobApplicationActivityTypeEnum,
  JobPerformanceSortByEnum,
  JobScreeningResponseTypeEnum,
  JobStatusEnum,
  RejectionDetails,
  SelectOption,
} from "@/lib/types";
import {
  formatMonthYear,
  getFullName,
  getYesNoLabel,
  pluralize,
  safeDateFormat,
} from "./common";

export function getCertificationExpiryLabel({
  doesNotExpire,
  expirationDate,
}: Pick<ApiApplicantCertification, "doesNotExpire" | "expirationDate">) {
  if (doesNotExpire === true) {
    return "No expiration";
  }

  const expiresOn = formatMonthYear(expirationDate);
  return expiresOn === null ? null : `Expires ${expiresOn}`;
}

export function getEmployerApplicationDetailLink(
  jobApplicationId: string,
): Route {
  return PATHS.EMPLOYER.APPLICATION_DETAIL.replace(
    ":id",
    jobApplicationId,
  ) as Route;
}

/** Text colour for a match score: green when strong, amber when fair, red when weak. */
export function getEmployerJobDetailLink(jobId: string): Route {
  return PATHS.EMPLOYER.JOB_DETAIL.replace(":id", jobId) as Route;
}

/** The post job wizard, filled with a draft job to finish or update. */
export function getEmployerEditJobLink(jobId: string): Route {
  const query = new URLSearchParams({ jobId });

  return `${PATHS.EMPLOYER.POST_JOB}?${query}` as Route;
}

/**
 * An open job at a school staff haven't verified yet. It stays hidden from
 * candidates until the school is verified.
 */
export function isJobVerificationPending({
  status,
  school,
}: Pick<ApiJobPerformance, "status" | "school">) {
  return (
    status === JobStatusEnum.OPEN &&
    school != null &&
    (school.verifiedAt ?? "") === ""
  );
}

/** Whether candidates can see the job on the public site. */
export function isJobLive(job: Pick<ApiJobPerformance, "status" | "school">) {
  return job.status === JobStatusEnum.OPEN && !isJobVerificationPending(job);
}

export function getEmployerJobPreviewLink(jobId: string): Route {
  return PATHS.EMPLOYER.JOB_PREVIEW.replace(":id", jobId) as Route;
}

/** The applications list, filtered to one job's applicants. */
export function getEmployerJobApplicationsLink(jobId: string): Route {
  const query = new URLSearchParams({ jobId });

  return `${PATHS.EMPLOYER.APPLICATIONS}?${query}` as Route;
}

export function getMatchScoreToneClassName(percent: number) {
  if (percent >= MATCH_SCORE_THRESHOLDS.STRONG) {
    return "text-success";
  }
  if (percent >= MATCH_SCORE_THRESHOLDS.FAIR) {
    return "text-warning";
  }

  return "text-destructive";
}

/** The ideal answer of a screening question, formatted for its input type. */
export function getScreeningIdealAnswerLabel({
  questionInputType,
  options,
  idealAnswers,
  minValue,
  maxValue,
}: ApiScreeningQuestion) {
  const answers = idealAnswers.map(({ idealAnswer }) => idealAnswer);

  if (questionInputType === JobScreeningResponseTypeEnum.NUMERIC) {
    if (minValue != null && maxValue != null) {
      return `${minValue} – ${maxValue}`;
    }
    if (minValue != null) {
      return `At least ${minValue}`;
    }
    if (maxValue != null) {
      return `At most ${maxValue}`;
    }
  }

  if (answers.length === 0) {
    return FALLBACK_VALUE;
  }

  switch (questionInputType) {
    case JobScreeningResponseTypeEnum.YES_NO:
      return getYesNoLabel(answers[0] === "true");
    case JobScreeningResponseTypeEnum.RADIO:
    case JobScreeningResponseTypeEnum.CHECKBOX:
      return answers
        .map(
          (answer) =>
            options.find(({ value }) => value === answer)?.label ?? answer,
        )
        .join(", ");
    case JobScreeningResponseTypeEnum.NUMERIC:
    default:
      return answers.join(", ");
  }
}

/** The remark stored on a rejected application, e.g. "Position filled — Hired internally". */
export function getRejectionRemark({ reason, explanation }: RejectionDetails) {
  return explanation !== undefined && explanation !== ""
    ? `${reason}${REJECTION_REMARK_SEPARATOR}${explanation}`
    : reason;
}

/** "First Last" for an applicant, without a trailing space when there's no last name; "Applicant" when both are missing. */
export function getApplicantName({
  firstName,
  lastName,
}: Pick<ApiApplicant, "firstName" | "lastName">) {
  return (
    trimToUndefined(getFullName(firstName ?? "", lastName)) ??
    APPLICANT_NAME_FALLBACK
  );
}

/** A status change is marked by its new stage; any other activity by its type. */
export function getApplicantActivityDisplay({
  activityType,
  status,
}: Pick<
  ApiApplicantActivity,
  "activityType" | "status"
>): ApplicantActivityDisplay {
  const statusDisplay =
    activityType === JobApplicationActivityTypeEnum.STATUS_CHANGED &&
    status != null
      ? APPLICANT_STATUS_CHANGE_DISPLAY[status]
      : undefined;

  return statusDisplay ?? APPLICANT_ACTIVITY_DISPLAY[activityType];
}

/** The "Applied within" option: a window, Custom range for dates from the URL, or Any. */
export function getAppliedWithinValue({
  applicationDate,
  dateFrom,
  dateTo,
}: Pick<ApplicationFilters, "applicationDate" | "dateFrom" | "dateTo">) {
  if (applicationDate !== undefined) {
    return applicationDate;
  }

  return dateFrom === undefined && dateTo === undefined
    ? String(ANY_FILTER_OPTION.value)
    : String(CUSTOM_DATE_RANGE_OPTION.value);
}

/** Reads an "Applied within" window from the URL or the drawer; "any" or anything else means no filter. */
export function parseApplicationDateFilter(value: string | null) {
  return Object.values(ApplicationDateFilterEnum).find(
    (option) => option === value && option !== ApplicationDateFilterEnum.ANY,
  );
}

function toBooleanQueryParam(value?: boolean): BooleanQueryParam | undefined {
  if (value === undefined) {
    return undefined;
  }

  return value ? "true" : "false";
}

/** Reads a "true"/"false" URL param or select value; anything else means no filter. */
export function parseBooleanFilter(value: string | null) {
  if (value === "true") {
    return true;
  }
  if (value === "false") {
    return false;
  }

  return undefined;
}

/** A blank or whitespace-only value means no filter. */
export function trimToUndefined(value?: string | null) {
  const trimmed = value?.trim() ?? "";

  return trimmed === "" ? undefined : trimmed;
}

/** The slider's ends mean "no limit", so only values inside them filter. */
export function getExperienceFilter([from, to]: [number, number]): Pick<
  ApplicationFilters,
  "minYearsOfExperience" | "maxYearsOfExperience"
> {
  const [lowest, highest] = APPLICANT_EXPERIENCE_BOUNDS;

  return {
    minYearsOfExperience: from > lowest ? from : undefined,
    maxYearsOfExperience: to < highest ? to : undefined,
  };
}

const getYearsLabel = (years: number) =>
  pluralize({
    length: years,
    singular: "year",
    plural: "years",
    empty: "0 years",
    showCount: true,
  });

export function getExperienceRangeLabel({
  minYearsOfExperience,
  maxYearsOfExperience,
}: Pick<ApplicationFilters, "minYearsOfExperience" | "maxYearsOfExperience">) {
  const from = minYearsOfExperience ?? APPLICANT_EXPERIENCE_BOUNDS[0];

  if (maxYearsOfExperience === undefined) {
    return minYearsOfExperience === undefined
      ? ANY_FILTER_LABEL
      : `${minYearsOfExperience}+ years`;
  }
  if (from === maxYearsOfExperience) {
    return getYearsLabel(from);
  }
  if (minYearsOfExperience === undefined) {
    return `Up to ${getYearsLabel(maxYearsOfExperience)}`;
  }

  return `${minYearsOfExperience}–${maxYearsOfExperience} years`;
}

/** The applicants API params for the applicant review filters. */
export function getApplicantFilterQuery(
  filters: ApplicationFilters,
): ApplicantsQueryParams {
  const toDay = (date?: Date) =>
    safeDateFormat(date, DateFormat.DATE_IN_Y_M_D, null) ?? undefined;

  return {
    location: trimToUndefined(filters.location),
    isAuthorizedToWork: toBooleanQueryParam(filters.isAuthorizedToWork),
    willingToRelocate: toBooleanQueryParam(filters.willingToRelocate),
    minYearsOfExperience: filters.minYearsOfExperience?.toString(),
    maxYearsOfExperience: filters.maxYearsOfExperience?.toString(),
    currentRole: trimToUndefined(filters.currentRole),
    applicationDate: filters.applicationDate,
    dateFrom: toDay(filters.dateFrom),
    dateTo: toDay(filters.dateTo),
  };
}

/** The drawer's starting selections for the applied filters. */
export function getApplicantFilterDraft(
  filters: ApplicationFilters,
): ApplicantFilterDraft {
  const anyValue = String(ANY_FILTER_OPTION.value);
  const [lowest, highest] = APPLICANT_EXPERIENCE_BOUNDS;

  return {
    location: filters.location === "" ? anyValue : filters.location,
    workAuthorization:
      toBooleanQueryParam(filters.isAuthorizedToWork) ?? anyValue,
    relocation: toBooleanQueryParam(filters.willingToRelocate) ?? anyValue,
    experience: [
      filters.minYearsOfExperience ?? lowest,
      filters.maxYearsOfExperience ?? highest,
    ],
    currentRole: filters.currentRole ?? "",
    appliedWithin: getAppliedWithinValue(filters),
  };
}

/** The filters a draft selects; "Custom range" keeps the applied dates, which the drawer can't edit. */
export function getDraftFilters(
  draft: ApplicantFilterDraft,
  appliedFilters: ApplicationFilters,
): ApplicationFilters {
  const isCustomRange =
    draft.appliedWithin === String(CUSTOM_DATE_RANGE_OPTION.value);

  return {
    ...appliedFilters,
    location:
      draft.location === String(ANY_FILTER_OPTION.value) ? "" : draft.location,
    isAuthorizedToWork: parseBooleanFilter(draft.workAuthorization),
    willingToRelocate: parseBooleanFilter(draft.relocation),
    ...getExperienceFilter(draft.experience),
    currentRole: draft.currentRole,
    applicationDate: parseApplicationDateFilter(draft.appliedWithin),
    dateFrom: isCustomRange ? appliedFilters.dateFrom : undefined,
    dateTo: isCustomRange ? appliedFilters.dateTo : undefined,
  };
}

/** The location dropdown's options; an applied location no applicant has anymore stays selectable. */
export function getLocationFilterOptions(
  locations: ApiApplicantLocation[],
  appliedLocation: string,
): SelectOption[] {
  const appliedKey = appliedLocation.toLowerCase();
  const options = locations.map(({ city }) => ({
    value: city.toLowerCase() === appliedKey ? appliedLocation : city,
    label: city,
  }));
  const isAppliedListed = options.some(
    ({ value }) => value === appliedLocation,
  );

  return appliedLocation === "" || isAppliedListed
    ? options
    : [{ value: appliedLocation, label: appliedLocation }, ...options];
}

/** Applicants per dropdown option, for the filters the counts API covers. */
export function getApplicantFilterOptionCounts(
  counts: ApiApplicantFilterCounts,
): ApplicantFilterOptionCounts {
  const byValue = (rows: { value: string | boolean; count: number }[]) =>
    Object.fromEntries(
      rows.map(({ value, count }) => [String(value).toLowerCase(), count]),
    );

  return {
    workAuthorization: byValue(counts.isAuthorizedToWork),
    relocation: byValue(counts.willingToRelocate),
    location: byValue(counts.location),
    appliedWithin: byValue(counts.applicationDate),
  };
}

/** Adds the option's applicant count once counts have loaded; the counts API leaves out options no applicant matches. */
export function getOptionWithCount(
  option: SelectOption,
  counts?: Record<string, number>,
): SelectOption {
  if (counts === undefined) {
    return option;
  }

  const key = String(option.value).toLowerCase();

  return { ...option, count: Object.hasOwn(counts, key) ? counts[key] : 0 };
}

/** Counts the filters that are sent; a range counts as one. */
export function getApplicantFilterCount(filters: ApplicationFilters) {
  const query = getApplicantFilterQuery(filters);

  return [
    query.location,
    query.isAuthorizedToWork,
    query.willingToRelocate,
    query.minYearsOfExperience ?? query.maxYearsOfExperience,
    query.currentRole,
    query.applicationDate ?? query.dateFrom ?? query.dateTo,
  ].filter((value) => value !== undefined).length;
}

/** Reads the employer jobs list state from the URL, ignoring invalid values. */
export function parseEmployerJobsSearchParams(
  searchParams: URLSearchParams,
): EmployerJobsSearchState {
  const status = jobStatusSchema.safeParse(searchParams.get("status")).data;
  const sortOption = EMPLOYER_JOB_SORT_OPTIONS.find(
    ({ value }) => value === searchParams.get("sortBy"),
  );
  const page = Number(searchParams.get("page"));

  return {
    search: searchParams.get("search") ?? "",
    filters: status !== undefined ? { status } : DEFAULT_EMPLOYER_JOB_FILTERS,
    sortBy: sortOption?.value ?? JobPerformanceSortByEnum.MOST_RECENT,
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}
