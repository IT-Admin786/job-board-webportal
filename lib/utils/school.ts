import type { Route } from "next";

import {
    DEFAULT_SCHOOL_FILTERS,
    FALLBACK_VALUE,
    PATHS,
    SCHOOL_GRADE_LABELS,
    SCHOOL_LEVEL_LABELS,
    SCHOOL_META_DESCRIPTION_MAX_LENGTH,
    URL_PROTOCOL_AND_WWW_REGEX,
    US_COUNTRY_CODE_REGEX,
} from "@/lib/constants";
import type { ApiSchoolPublic } from "@/lib/schemas";
import {
    SchoolDetailTabEnum,
    SchoolLevelEnum,
    SchoolSectorEnum,
    SchoolSortByEnum,
    SchoolTypeEnum,
    type LocationSelectOption,
    type SchoolContactLink,
    type SchoolFilters,
    type SchoolSocialLink,
} from "@/lib/types";
import { formatPhoneNumber, getPhoneCallUrl, pluralize } from "./common";
import { isEnumValue } from "./enum";
import { stripHtml } from "./html";

type SchoolAddress = Pick<ApiSchoolPublic, "address">;

/** US address order, e.g. "Austin, TX 78701"; missing parts are skipped. */
export function getSchoolLocationLabel({ address }: SchoolAddress) {
    const cityState = [address?.city, address?.stateCode ?? address?.state]
        .filter(Boolean)
        .join(", ");
    const location = [cityState, address?.zipCode].filter(Boolean).join(" ");

    return location || FALLBACK_VALUE;
}

/** The full street address, e.g. "12 Main St, Austin, TX 78701", or null without a city. */
export function getSchoolStreetAddress({ address }: SchoolAddress) {
    if (!address?.city) return null;

    return [address.addressLine1, getSchoolLocationLabel({ address })]
        .filter(Boolean)
        .join(", ");
}

export function getSchoolDetailLink(slug: string): Route {
    return PATHS.SCHOOLS.DETAIL.replace(":slug", slug) as Route;
}

/** The school's page with its open roles tab open. */
export function getSchoolOpenJobsLink(slug: string): Route {
    return `${getSchoolDetailLink(slug)}#${SchoolDetailTabEnum.OPEN_ROLES}` as Route;
}

export function getSchoolLevelsLabel(school: Pick<ApiSchoolPublic, "levels">) {
    return school.levels.map((level) => SCHOOL_LEVEL_LABELS[level]).join(", ");
}

/** e.g. "Pre-K to 8", or one grade alone; null when either end is unknown. */
export function getSchoolGradeRangeLabel({
    lowestGrade,
    highestGrade,
}: Pick<ApiSchoolPublic, "lowestGrade" | "highestGrade">) {
    if (!lowestGrade || !highestGrade) return null;
    if (lowestGrade === highestGrade) return SCHOOL_GRADE_LABELS[lowestGrade];

    return `${SCHOOL_GRADE_LABELS[lowestGrade]} to ${SCHOOL_GRADE_LABELS[highestGrade]}`;
}

/** The school's social profiles that are filled in, in a fixed order. */
export function getSchoolSocialLinks(
    school: Pick<
        ApiSchoolPublic,
        "facebookUrl" | "instagramUrl" | "linkedinUrl" | "xUrl" | "youtubeUrl"
    >,
): SchoolSocialLink[] {
    const links: { label: SchoolSocialLink["label"]; url?: string | null }[] = [
        { label: "Facebook", url: school.facebookUrl },
        { label: "Instagram", url: school.instagramUrl },
        { label: "LinkedIn", url: school.linkedinUrl },
        { label: "X", url: school.xUrl },
        { label: "YouTube", url: school.youtubeUrl },
    ];

    return links.filter((link): link is SchoolSocialLink => Boolean(link.url));
}

/** Website, email and phone that are filled in, as links. */
export function getSchoolContactLinks(
    school: Pick<ApiSchoolPublic, "website" | "contactEmail" | "contactMobile">,
): SchoolContactLink[] {
    const links: SchoolContactLink[] = [];

    if (school.website) {
        links.push({
            label: "Website",
            value: school.website.replace(URL_PROTOCOL_AND_WWW_REGEX, ""),
            href: school.website,
            isExternal: true,
        });
    }
    if (school.contactEmail) {
        links.push({
            label: "Email",
            value: school.contactEmail,
            href: `mailto:${school.contactEmail}`,
            isExternal: false,
        });
    }
    if (school.contactMobile) {
        links.push({
            label: "Phone",
            value: formatPhoneNumber(
                school.contactMobile.replace(US_COUNTRY_CODE_REGEX, ""),
            ),
            href: getPhoneCallUrl(school.contactMobile),
            isExternal: false,
        });
    }

    return links;
}

/** The school's own description, or one built from its location and open roles. */
export function getSchoolMetaDescription(school: ApiSchoolPublic) {
    const description = stripHtml(school.description);
    if (description) {
        return description.length > SCHOOL_META_DESCRIPTION_MAX_LENGTH
            ? `${description.slice(0, SCHOOL_META_DESCRIPTION_MAX_LENGTH - 1).trimEnd()}…`
            : description;
    }

    const location = school.address?.city
        ? ` in ${getSchoolLocationLabel(school)}`
        : "";
    const openRoles = pluralize({
        length: school.openJobsCount,
        singular: "open role",
        plural: "open roles",
        empty: "no open roles right now",
        showCount: true,
    });

    return `Explore ${school.name}${location}: school profile, ${openRoles} and how to apply.`;
}

/** schema.org data that lets search engines show the school as an organization. */
export function getSchoolJsonLd(school: ApiSchoolPublic) {
    const [longitude, latitude] = school.address?.location?.coordinates ?? [];

    return {
        "@context": "https://schema.org",
        "@type": "School",
        name: school.name,
        description: stripHtml(school.description) || undefined,
        logo: school.logoUrl ?? undefined,
        image: school.coverImageUrl ?? school.logoUrl ?? undefined,
        telephone: school.contactMobile ?? undefined,
        email: school.contactEmail ?? undefined,
        url: school.website ?? undefined,
        sameAs: getSchoolSocialLinks(school).map((link) => link.url),
        parentOrganization: school.district
            ? { "@type": "Organization", name: school.district.name }
            : undefined,
        address: school.address
            ? {
                "@type": "PostalAddress",
                streetAddress: school.address.addressLine1 ?? undefined,
                addressLocality: school.address.city ?? undefined,
                addressRegion:
                    school.address.stateCode ?? school.address.state ?? undefined,
                postalCode: school.address.zipCode ?? undefined,
                addressCountry: "US",
            }
            : undefined,
        geo:
            latitude !== undefined && longitude !== undefined
                ? { "@type": "GeoCoordinates", latitude, longitude }
                : undefined,
    };
}

export function formatStudentCount(count: number) {
    return new Intl.NumberFormat("en-US").format(count);
}

/** Number of filters applied besides search and sort, for the mobile filter button. */
export function getActiveSchoolFilterCount(filters: SchoolFilters) {
    return (
        filters.sectors.length +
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
        sectors: searchParams
            .getAll("sectors")
            .filter((sector) => isEnumValue(SchoolSectorEnum, sector)),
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
