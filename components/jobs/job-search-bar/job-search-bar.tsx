"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { LocationSearchSelect } from "@/components/common";
import { SearchInput } from "@/components/common/search-input";
import { SelectWithLabel } from "@/components/common/select-with-label";
import { Button, FieldError } from "@/components/ui";
import { useJobSearchContext } from "@/app/jobs/job-search-provider";

import { getJobCategoriesClient } from "@/lib/api";
import { ApiJobCategory } from "@/lib/schemas";
import {
  JobSearchFilters,
  JobSearchFiltersInput,
  jobSearchFiltersSchema,
} from "@/lib/schemas/jobs/job-search";
import { type SelectOption } from "@/lib/types";
import { useApiSelect, useLocationSearch } from "@/hooks";

const DEFAULT_RADIUS: SelectOption[] = [
  { value: 25, label: "25 miles" },
  { value: 10, label: "10 miles" },
  { value: 5, label: "5 miles" },
  { value: 50, label: "50 miles" },
];

export function JobSearchBar() {
  const locationSearch = useLocationSearch();
  const { queryParams, setJobSearchParams } = useJobSearchContext();

  const jobCategoryId = queryParams.jobCategoryId ?? null;
  const categoryName = queryParams.categoryName ?? null;
  const radialDistanceInMiles =
    queryParams.radialDistanceInMiles ?? DEFAULT_RADIUS[0].value;

  const { control, handleSubmit, setValue } = useForm<
    JobSearchFiltersInput,
    unknown,
    JobSearchFilters
  >({
    resolver: zodResolver(jobSearchFiltersSchema),
    defaultValues: {
      search: queryParams.search ?? null,
      coordinates: queryParams.coordinates ?? null,
      jobCategoryId,
      categoryName,
      radialDistanceInMiles,
    },
  });

  const onSubmit = (data: JobSearchFilters) => {
    setJobSearchParams(data);
  };

  const {
    selectOptions: categoryOptions,
    isLoading: isCategoryLoading,
    selectedOption: selectedCategory,
    onValueChange: onCategoryValueChange,
    onScroll: onCategoryListScroll,
  } = useApiSelect<ApiJobCategory>({
    queryKey: ["jobCategories"],
    fetchFunction: getJobCategoriesClient,
    objectToSelectOption: (jobCategory) => ({
      value: jobCategory.jobCategoryId,
      label: jobCategory.name,
    }),
    defaultOption:
      jobCategoryId && categoryName
        ? {
            value: jobCategoryId,
            label: categoryName,
          }
        : null,
  });

  return (
    <form
      className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3 sm:grid sm:grid-cols-2 sm:items-center lg:grid-cols-6 lg:items-center"

      onSubmit={handleSubmit(onSubmit)}
      role="search"
      aria-label="Job search"
    >
      <Controller
        control={control}
        name="search"
        render={({ field, fieldState: { error } }) => {
          return (
            <SearchInput
              containerClassName="lg:col-span-2 space-y-0"
              aria-label="Job title, keywords, or company"
              placeholder="Job title, keywords, or company"
              error={error?.message}
              isNotEmpty={Boolean(field.value)}
              {...field}
              onClear={() => {
                field.onChange("");
              }}
            />
          );
        }}
      />
      <Controller
        control={control}
        name="jobCategoryId"
        render={({ field, fieldState: { error } }) => {
          return (
            <SelectWithLabel
              aria-label="Category"
              isLoading={isCategoryLoading}
              comboboxProps={{
                filteredItems: categoryOptions,
                value: selectedCategory,
                onValueChange: (value) => {
                  onCategoryValueChange(field.onChange, value);
                  setValue("categoryName", value?.label);
                },
              }}
              comboboxListProps={{
                onScroll: onCategoryListScroll,
              }}
              placeholder="Select a category"
              emptyText="No categories found"
              error={error?.message}
            />
          );
        }}
      />
      <Controller
        control={control}
        name="coordinates"
        render={({ field, fieldState: { error } }) => {
          return (
            <div className="space-y-1">
              <LocationSearchSelect
                name="coordinates"
                placeholder="City, state, or remote"
                {...locationSearch}
                comboInputProps={{ className: "min-w-0" }}
                onLocationChange={(location) => {
                  console.log(location);
                  field.onChange(
                    location?.latitude + "," + location?.longitude,
                  );
                }}
              />
              {error?.message ? (
                <FieldError className="mt-1">{error.message}</FieldError>
              ) : null}
            </div>
          );
        }}
      />

      <Controller
        control={control}
        name="radialDistanceInMiles"
        render={({ field, fieldState: { error } }) => {
          const selectedOption = DEFAULT_RADIUS.find(
            (item) => item.value === field.value,
          );
          return (
            <SelectWithLabel
              aria-label="Search radialDistanceInMiles"
              comboboxProps={{
                items: DEFAULT_RADIUS,
                value: selectedOption,
                onValueChange: (option) => {
                  field.onChange(option?.value);
                },
              }}
              comboInputProps={{
                showClear: false,
              }}
              placeholder="Select a radialDistanceInMiles"
              emptyText="No radialDistanceInMiles found"
              error={error?.message}
            />
          );
        }}
      />
      <Button type="submit" className="sm:col-span-2 lg:col-span-1">
        Search Jobs
      </Button>
    </form>
  );
}
