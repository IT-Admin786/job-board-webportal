"use client";

import { Search } from "lucide-react";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { Select } from "@/components/common/select";
import { SelectWithLabel } from "@/components/common/select-with-label";
import { Button, Input } from "@/components/ui";

import { useLocationSearch } from "@/hooks";
import type {
  JobSearchValues,
  LocationSuggestion,
  SelectOption,
} from "@/lib/types";
import { cn } from "@/lib/utils";

interface LocationFormValues {
  location: string;
}

interface JobSearchBarProps {
  values?: Partial<JobSearchValues>;
  categoryOptions?: SelectOption[];
  radiusOptions?: SelectOption[];
  onSubmit?: (_values: JobSearchValues) => void;
  className?: string;
}

const DEFAULT_RADIUS: SelectOption[] = [
  { value: "5", label: "5 miles" },
  { value: "10", label: "10 miles" },
  { value: "25", label: "25 miles" },
  { value: "50", label: "50 miles" },
];

export function JobSearchBar({
  values,
  categoryOptions = [],
  radiusOptions = DEFAULT_RADIUS,
  onSubmit,
  className,
}: JobSearchBarProps) {
  const [selectedCategory, setSelectedCategory] = useState<SelectOption | null>(
    () => categoryOptions.find((option) => option.value === values?.category) ?? null,
  );
  const [selectedLocation, setSelectedLocation] =
    useState<LocationSuggestion | null>(null);
  const locationSearch = useLocationSearch({
    onLocationSelect: setSelectedLocation,
  });
  const { control: locationControl } = useForm<LocationFormValues>({
    defaultValues: { location: "" },
  });

  useEffect(() => {
    setSelectedCategory(
      categoryOptions.find((option) => option.value === values?.category) ?? null,
    );
  }, [categoryOptions, values?.category]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onSubmit?.({
      keywords: String(data.get("keywords") ?? ""),
      category: String(data.get("category") ?? ""),
      location: selectedLocation?.displayName ?? "",
      radius: String(data.get("radius") ?? ""),
    });
  };

  return (
    <form
      className={cn(
        "flex flex-col gap-3 rounded-xl border border-border bg-card p-3 sm:grid sm:grid-cols-2 sm:items-center lg:grid-cols-6 lg:items-center",
        className,
      )}
      onSubmit={handleSubmit}
      role="search"
      aria-label="Job search"
    >
      <Input
        className="lg:col-span-2"
        name="keywords"
        aria-label="Job title, keywords, or company"
        placeholder="Job title, keywords, or company"
        defaultValue={values?.keywords}
        leadingIcon={<Search size={18} />}
      />
      <SelectWithLabel
        aria-label="Category"
        comboboxProps={{
          items: categoryOptions,
          value: selectedCategory,
          onValueChange: setSelectedCategory,
        }}
        placeholder="Select a category"
        emptyText="No categories found"
      />
      <Controller
        name="location"
        control={locationControl}
        render={({ field }) => (
          <Select
            name="location"
            aria-label="Location"
            placeholder="City, state, or remote"
            {...locationSearch}
            onValueChange={(option) =>
              locationSearch.onValueChange(field, option)
            }
            comboInputProps={{
              ...locationSearch.comboInputProps,
              className: "min-w-0",
            }}
          />
        )}
      />
      <SelectWithLabel
        aria-label="Search radius"
        comboboxProps={{
          items: radiusOptions,
        }}
        placeholder="Select a radius"
        emptyText="No radius found"
      />
      <Button type="submit" className="sm:col-span-2 lg:col-span-1">
        Search Jobs
      </Button>
    </form>
  );
}
