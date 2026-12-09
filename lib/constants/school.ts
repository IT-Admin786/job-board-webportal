import {
  SchoolLevelEnum,
  SchoolSortByEnum,
  SchoolTypeEnum,
  type BadgeTone,
  type SchoolFilters,
  type SelectOption,
} from "@/lib/types";

export const SCHOOL_PAGE_LIMIT = 9;

export const SCHOOLS_QUERY_KEY = ["schools"];
export const SCHOOL_SUMMARY_QUERY_KEY = ["school-summary"];

export const DEFAULT_SCHOOL_RADIUS_IN_MILES = 25;

export const SCHOOL_RADIUS_OPTIONS: SelectOption[] = [5, 10, 25, 50, 100].map(
  (miles) => ({ value: String(miles), label: `Within ${miles} miles` }),
);

export const DEFAULT_SCHOOL_FILTERS: SchoolFilters = {
  search: "",
  coordinates: null,
  address: null,
  radialDistanceInMiles: null,
  types: [],
  levels: [],
  isHiringOnly: false,
  sortBy: SchoolSortByEnum.MOST_OPEN_JOBS,
};

export const SCHOOL_TYPE_LABELS: Record<SchoolTypeEnum, string> = {
  [SchoolTypeEnum.PUBLIC]: "Public",
  [SchoolTypeEnum.CHARTER]: "Charter",
  [SchoolTypeEnum.PRIVATE]: "Private",
};

export const SCHOOL_TYPE_TONES: Record<SchoolTypeEnum, BadgeTone> = {
  [SchoolTypeEnum.PUBLIC]: "primary",
  [SchoolTypeEnum.CHARTER]: "success",
  [SchoolTypeEnum.PRIVATE]: "neutral",
};

export const SCHOOL_LEVEL_LABELS: Record<SchoolLevelEnum, string> = {
  [SchoolLevelEnum.ELEMENTARY]: "Elementary",
  [SchoolLevelEnum.MIDDLE]: "Middle School",
  [SchoolLevelEnum.HIGH]: "High School",
  [SchoolLevelEnum.K_12]: "K-12",
};

export const SCHOOL_SORT_OPTIONS: SelectOption[] = [
  { value: SchoolSortByEnum.MOST_OPEN_JOBS, label: "Sort: Most Open Roles" },
  { value: SchoolSortByEnum.NAME_A_TO_Z, label: "Sort: Name (A-Z)" },
  { value: SchoolSortByEnum.LARGEST, label: "Sort: Largest First" },
];

export const SCHOOL_SUMMARY_STALE_TIME_MS = 15 * 60 * 1000;
