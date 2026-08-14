"use client";

import type { FormEvent } from "react";

import {
  Button,
  Input,
  Select,
  SearchIcon,
  LocationIcon,
} from "@/components/ui";
import type { SelectOption } from "@/components/ui";

import { cn } from "@/lib/utils";

export interface JobSearchValues {
  keywords: string;
  category: string;
  location: string;
  radius: string;
}

export interface JobSearchBarProps {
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
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onSubmit?.({
      keywords: String(data.get("keywords") ?? ""),
      category: String(data.get("category") ?? ""),
      location: String(data.get("location") ?? ""),
      radius: String(data.get("radius") ?? ""),
    });
  };

  return (
    <form
      className={cn(
        "flex flex-col gap-3 rounded-xl border border-border bg-card p-3 sm:grid sm:grid-cols-2 sm:items-center lg:flex lg:flex-row lg:items-center",
        className,
      )}
      onSubmit={handleSubmit}
      role="search"
      aria-label="Job search"
    >
      <Input
        className="min-w-0 lg:flex-1"
        name="keywords"
        aria-label="Job title, keywords, or company"
        placeholder="Job title, keywords, or company"
        defaultValue={values?.keywords}
        leadingIcon={<SearchIcon size={18} />}
      />
      <Select
        className="min-w-0 lg:flex-1"
        name="category"
        aria-label="Category"
        options={categoryOptions}
        defaultValue={values?.category}
      />
      <Input
        className="min-w-0 lg:flex-1"
        name="location"
        aria-label="Location"
        placeholder="City, state, or remote"
        defaultValue={values?.location}
        leadingIcon={<LocationIcon size={18} />}
      />
      <Select
        className="min-w-0 lg:flex-1"
        name="radius"
        aria-label="Search radius"
        options={radiusOptions}
        defaultValue={values?.radius}
      />
      <Button type="submit" className="sm:col-span-2">
        Search Jobs
      </Button>
    </form>
  );
}
