import {
  SchoolGradeEnum,
  SchoolLevelEnum,
  SchoolSectorEnum,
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
  sectors: [],
  types: [],
  levels: [],
  isHiringOnly: false,
  sortBy: SchoolSortByEnum.MOST_OPEN_JOBS,
};

export const SCHOOL_SECTOR_LABELS: Record<SchoolSectorEnum, string> = {
  [SchoolSectorEnum.PUBLIC]: "Public",
  [SchoolSectorEnum.PRIVATE]: "Private",
};

export const SCHOOL_SECTOR_TONES: Record<SchoolSectorEnum, BadgeTone> = {
  [SchoolSectorEnum.PUBLIC]: "primary",
  [SchoolSectorEnum.PRIVATE]: "neutral",
};

export const SCHOOL_TYPE_LABELS: Record<SchoolTypeEnum, string> = {
  [SchoolTypeEnum.TRADITIONAL]: "Traditional",
  [SchoolTypeEnum.CHARTER]: "Charter",
  [SchoolTypeEnum.MAGNET]: "Magnet",
  [SchoolTypeEnum.SPECIAL_EDUCATION]: "Special Education",
  [SchoolTypeEnum.ALTERNATIVE]: "Alternative",
  [SchoolTypeEnum.VOCATIONAL]: "Vocational",
  [SchoolTypeEnum.ONLINE]: "Online",
};

export const SCHOOL_SECTOR_OPTIONS: SelectOption[] = Object.values(
  SchoolSectorEnum,
).map((value) => ({ value, label: SCHOOL_SECTOR_LABELS[value] }));

export const SCHOOL_TYPE_OPTIONS: SelectOption[] = Object.values(
  SchoolTypeEnum,
).map((value) => ({ value, label: SCHOOL_TYPE_LABELS[value] }));

/** Short grade names, as in "Pre-K to 8". */
export const SCHOOL_GRADE_LABELS: Record<SchoolGradeEnum, string> = {
  [SchoolGradeEnum.PRE_K]: "Pre-K",
  [SchoolGradeEnum.KINDERGARTEN]: "K",
  [SchoolGradeEnum.GRADE_1]: "1",
  [SchoolGradeEnum.GRADE_2]: "2",
  [SchoolGradeEnum.GRADE_3]: "3",
  [SchoolGradeEnum.GRADE_4]: "4",
  [SchoolGradeEnum.GRADE_5]: "5",
  [SchoolGradeEnum.GRADE_6]: "6",
  [SchoolGradeEnum.GRADE_7]: "7",
  [SchoolGradeEnum.GRADE_8]: "8",
  [SchoolGradeEnum.GRADE_9]: "9",
  [SchoolGradeEnum.GRADE_10]: "10",
  [SchoolGradeEnum.GRADE_11]: "11",
  [SchoolGradeEnum.GRADE_12]: "12",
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

export const SCHOOL_JOBS_PAGE_LIMIT = 6;

export const SCHOOL_JOBS_QUERY_KEY = ["school-jobs"];

/** How long a school page's server data is cached before it is fetched again. */
export const SCHOOL_DETAIL_CACHE_MAX_AGE_SECONDS = 300;

/** Search engines cut descriptions off at about this many characters. */
export const SCHOOL_META_DESCRIPTION_MAX_LENGTH = 160;

export const SCHOOL_IMAGES_DISCLAIMER =
  "The school logo and banner image are provided by the school or taken from publicly available sources. They are shown only to help identify the school, remain the property of their respective owners, and do not imply any endorsement. If an image is incorrect, or you own it and want it removed, please contact us.";
