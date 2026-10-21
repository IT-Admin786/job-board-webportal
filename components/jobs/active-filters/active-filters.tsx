"use client";

import { X } from "lucide-react";
import { useMemo } from "react";

import { Badge, Button } from "@/components/ui";
import { useJobSearchContext } from "@/app/(public)/jobs/job-search-provider";

import { DateFormat, JOB_DATE_POSTED_OPTION_MAP } from "@/lib/constants";
import { jobSearchFiltersSchemaKeys } from "@/lib/schemas/jobs/job-search";
import { AllJobFilters } from "@/lib/types";
import {
  capitalize,
  capitalizeCamelCase,
  removeDelimiters,
  safeDateFormat,
} from "@/lib/utils";

type ActiveFilter = {
  key: keyof AllJobFilters;
  value: string;
};

const ACTIVE_FILTER_LIMIT = 5;
export function ActiveFilters() {
  const { queryParams, clearAllFilters, setJobSearchParams } =
    useJobSearchContext();

  const { activeFilters, allActiveFiltersLength } = useMemo(() => {
    const allActiveFilters: ActiveFilter[] = [];

    for (const key in queryParams) {
      if (jobSearchFiltersSchemaKeys.safeParse(key).success || key === "sortBy")
        continue;

      const paramKey = key as keyof AllJobFilters;
      const paramValue = queryParams[paramKey];

      if (Array.isArray(paramValue)) {
        paramValue.forEach((v) => {
          allActiveFilters.push({
            key: paramKey,
            value: v,
          });
        });
      } else {
        if (paramValue) {
          allActiveFilters.push({
            key: paramKey,
            value: String(paramValue),
          });
        }
      }
    }

    return {
      activeFilters: allActiveFilters.slice(0, ACTIVE_FILTER_LIMIT),
      allActiveFiltersLength: allActiveFilters.length,
    };
  }, [queryParams]);

  const removeFilter = (filter: ActiveFilter) => {
    const queryParamFieldValue = queryParams[filter.key];
    const isValueArray = Array.isArray(queryParamFieldValue);
    const newValue = isValueArray
      ? queryParamFieldValue.filter((value) => value !== filter.value)
      : null;

    setJobSearchParams({
      ...queryParams,
      [filter.key]: newValue,
    });
  };

  return Object.values(activeFilters).length <= 0 ? (
    <></>
  ) : (
    <div className="flex flex-wrap items-center gap-2">
      <span
        id="active-filters-label"
        className="text-body-sm font-semibold text-muted-foreground"
      >
        Active Filters:
      </span>

      <ul
        className="flex flex-wrap items-center gap-2"
        role="list"
        aria-labelledby="active-filters-label"
      >
        {activeFilters.map((activeFilter) => {
          const { key: filterName, value } = activeFilter;
          let filterValue = value;

          if (filterName === "postedDateAfter") {
            const date = safeDateFormat(
              filterValue,
              DateFormat.DATE_IN_Y_M_D,
              "-",
            );

            if (date) {
              filterValue = JOB_DATE_POSTED_OPTION_MAP()[date] ?? date;
            }
          }

          return (
            <li key={`${filterName}-${filterValue}-active-filters`}>
              <Badge tone="primary" shape="pill">
                <span className="text-caption">
                  {capitalizeCamelCase(filterName)}:{" "}
                  {capitalize(removeDelimiters(String(filterValue), "_"))}
                </span>
                <Button
                  type="button"
                  className="inline-flex items-center justify-center rounded-full text-inherit hover:bg-primary-100 min-h-fit"
                  aria-label={`Remove ${filterName} filter`}
                  variant="link"
                  onClick={() => removeFilter(activeFilter)}
                >
                  <X size={14} />
                </Button>
              </Badge>
            </li>
          );
        })}
        {allActiveFiltersLength > ACTIVE_FILTER_LIMIT && (
          <li className="text-caption">
            + {allActiveFiltersLength - ACTIVE_FILTER_LIMIT} more
          </li>
        )}
      </ul>

      <Button
        type="button"
        variant="tertiary"
        onClick={clearAllFilters}
        size="sm"
      >
        Clear all
      </Button>
    </div>
  );
}
