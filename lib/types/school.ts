export enum SchoolTypeEnum {
  PUBLIC = "public",
  CHARTER = "charter",
  PRIVATE = "private",
}

export enum SchoolLevelEnum {
  ELEMENTARY = "elementary",
  MIDDLE = "middle",
  HIGH = "high",
  K_12 = "k_12",
}

export enum SchoolSortByEnum {
  MOST_OPEN_JOBS = "most_open_jobs",
  NAME_A_TO_Z = "name_a_to_z",
  LARGEST = "largest",
}

export interface SchoolFilters {
  search: string;
  /** "latitude,longitude" of the picked location, sent to the API. */
  coordinates: string | null;
  /** Label of the picked location; kept in the URL only to show it again. */
  address: string | null;
  radialDistanceInMiles: number | null;
  types: SchoolTypeEnum[];
  levels: SchoolLevelEnum[];
  isHiringOnly: boolean;
  sortBy: SchoolSortByEnum;
}

export type SchoolsQueryParams = Partial<SchoolFilters> & {
  page?: number;
  limit?: number;
};
