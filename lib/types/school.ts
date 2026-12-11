export enum SchoolSectorEnum {
    PUBLIC = "public",
    PRIVATE = "private",
}

export enum SchoolTypeEnum {
    TRADITIONAL = "traditional",
    CHARTER = "charter",
    MAGNET = "magnet",
    SPECIAL_EDUCATION = "special_education",
    ALTERNATIVE = "alternative",
    VOCATIONAL = "vocational",
    ONLINE = "online",
}

/** In school order, lowest first. */
export enum SchoolGradeEnum {
    PRE_K = "pre_k",
    KINDERGARTEN = "kindergarten",
    GRADE_1 = "grade_1",
    GRADE_2 = "grade_2",
    GRADE_3 = "grade_3",
    GRADE_4 = "grade_4",
    GRADE_5 = "grade_5",
    GRADE_6 = "grade_6",
    GRADE_7 = "grade_7",
    GRADE_8 = "grade_8",
    GRADE_9 = "grade_9",
    GRADE_10 = "grade_10",
    GRADE_11 = "grade_11",
    GRADE_12 = "grade_12",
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
    sectors: SchoolSectorEnum[];
    types: SchoolTypeEnum[];
    levels: SchoolLevelEnum[];
    isHiringOnly: boolean;
    sortBy: SchoolSortByEnum;
}

export type SchoolsQueryParams = Partial<SchoolFilters> & {
    page?: number;
    limit?: number;
};

export type SchoolJobsQueryParams = {
    schoolId: string;
    page?: number;
    limit?: number;
};

export type SchoolSocialPlatform =
    "Facebook" | "Instagram" | "LinkedIn" | "X" | "YouTube";

export interface SchoolSocialLink {
    label: SchoolSocialPlatform;
    url: string;
}

export type SchoolContactChannel = "Website" | "Email" | "Phone";

export interface SchoolContactLink {
    label: SchoolContactChannel;
    value: string;
    href: string;
    /** Opens in a new tab. */
    isExternal: boolean;
}

/** Tabs of a school's page, kept in the URL hash. */
export enum SchoolDetailTabEnum {
    ABOUT = "about",
    OPEN_ROLES = "open-roles",
}
