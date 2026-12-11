import type { Route } from "next";

import { DEFAULT_SCHOOL_FILTERS, FALLBACK_VALUE, PATHS } from "@/lib/constants";
import type { ApiSchoolPublic } from "@/lib/schemas";
import {
  SchoolLevelEnum,
  SchoolSortByEnum,
  SchoolTypeEnum,
  type LocationSelectOption,
  type SchoolFilters,
} from "@/lib/types";
import { isEnumValue } from "./enum";

/** US address order, e.g. "Austin, TX 78701"; missing parts are skipped. */
export function getSchoolLocationLabel({ address }: ApiSchoolPublic) {
  const cityState = [address?.city, address?.stateCode ?? address?.state]
    .filter(Boolean)
    .join(", ");
  const location = [cityState, address?.zipCode].filter(Boolean).join(" ");

  return location || FALLBACK_VALUE;
}

/** Jobs list searched by the school's name, until jobs can be filtered by school id. */
export function getSchoolJobsLink(schoolName: string): Route {
  const query = new URLSearchParams({ search: schoolName });

  return `${PATHS.JOBS.LIST}?${query.toString()}` as Route;
}

export function formatStudentCount(count: number) {
  return new Intl.NumberFormat("en-US").format(count);
}

/** Number of filters applied besides search and sort, for the mobile filter button. */
export function getActiveSchoolFilterCount(filters: SchoolFilters) {
  return (
    filters.types.length +
    filters.levels.length +
    Number(filters.isHiringOnly) +
    Number(Boolean(filters.coordinates))
  );
}

/** "latitude,longitude" with both parts in range, or null. */
function parseCoordinates(value: string | null) {
  const [latitude, longitude] = (value ?? "").split(",").map(Number);
  const isValid =
    Math.abs(latitude) <= 90 &&
    Math.abs(longitude) <= 180 &&
    value?.split(",").length === 2;

  return isValid ? { latitude, longitude } : null;
}

function parseRadius(value: string | null) {
  const radius = Number(value);

  return value && Number.isFinite(radius) && radius > 0 ? radius : null;
}

/** Filters and page read from the URL; unknown or invalid values fall back to the defaults. */
export function getSchoolFiltersFromSearchParams(
  searchParams: URLSearchParams,
) {
  const sortBy = searchParams.get("sortBy");
  const page = Number(searchParams.get("page"));
  const coordinates = parseCoordinates(searchParams.get("coordinates"));

  const filters: SchoolFilters = {
    search: searchParams.get("search")?.trim() ?? "",
    coordinates: coordinates
      ? `${coordinates.latitude},${coordinates.longitude}`
      : null,
    address: coordinates ? searchParams.get("address") : null,
    radialDistanceInMiles: parseRadius(
      searchParams.get("radialDistanceInMiles"),
    ),
    types: searchParams
      .getAll("types")
      .filter((type) => isEnumValue(SchoolTypeEnum, type)),
    levels: searchParams
      .getAll("levels")
      .filter((level) => isEnumValue(SchoolLevelEnum, level)),
    isHiringOnly: searchParams.get("isHiringOnly") === "true",
    sortBy: isEnumValue(SchoolSortByEnum, sortBy)
      ? sortBy
      : DEFAULT_SCHOOL_FILTERS.sortBy,
  };

  return { filters, page: Number.isInteger(page) && page > 1 ? page : 1 };
}

/** The picked location as an option for the location search, restored from the filters. */
export function getSchoolLocationOption(
  filters: SchoolFilters,
): LocationSelectOption | null {
  const coordinates = parseCoordinates(filters.coordinates);
  if (!coordinates || !filters.coordinates) return null;

  return {
    value: filters.coordinates,
    label: filters.address || "Selected location",
    ...coordinates,
  };
}

/** Location filters for a picked location, or cleared ones when it is removed. */
export function getSchoolLocationFilters(
  location: LocationSelectOption | null,
): Pick<SchoolFilters, "coordinates" | "address"> {
  if (location?.latitude === undefined || location.longitude === undefined) {
    return { coordinates: null, address: null };
  }

  return {
    coordinates: `${location.latitude},${location.longitude}`,
    address: location.label,
  };
}

/**
 * Query params for the changed filters. Empty values and the default sort map
 * to null so they are removed and the URL only holds what the user picked.
 */
export function getSchoolSearchParams(changes: Partial<SchoolFilters>) {
  const params: Record<string, unknown> = { ...changes };

  if (changes.sortBy === DEFAULT_SCHOOL_FILTERS.sortBy) params.sortBy = null;
  if (changes.isHiringOnly === false) params.isHiringOnly = null;

  return params;
}
