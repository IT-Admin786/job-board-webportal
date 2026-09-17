"use client";

import { Search } from "lucide-react";
import type { FormEvent } from "react";
import { Controller, useForm } from "react-hook-form";

import { Select } from "@/components/common/select";
import { Button, Input } from "@/components/ui";

import { useLocationSearch, useQueryParams } from "@/hooks";
import type { LocationFieldValues } from "@/hooks/use-location-search";

interface JobsSearchParams extends Record<string, string> {
  search: string;
  coordinates: string;
}

export function HeroSearchForm() {
  const { setParams } = useQueryParams<JobsSearchParams>();
  const { control: locationControl } = useForm<LocationFieldValues>({
    defaultValues: { location: "" },
  });
  const locationSearch = useLocationSearch(locationControl);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const keywords = String(data.get("keywords") ?? "").trim();
    const location = locationSearch.value;
    const coordinates = location
      ? `${location.latitude},${location.longitude}`
      : "";

    setParams({ search: keywords, coordinates }, { path: "/jobs", push: true });
  };

  return (
    <form
      className="flex flex-col gap-3 md:flex-row md:items-center lg:w-full lg:max-w-3xl"
      onSubmit={handleSubmit}
      role="search"
    >
      <Input
        className="flex-1"
        name="keywords"
        aria-label="Job title or keyword"
        placeholder="Job title or keyword"
        leadingIcon={<Search size={16} />}
      />
      <Controller
        name="location"
        control={locationControl}
        render={({ field }) => (
          <Select
            name="location"
            aria-label="City or ZIP code"
            placeholder="City or ZIP code"
            {...locationSearch}
            onValueChange={(option) =>
              locationSearch.onValueChange(field, option)
            }
            comboInputProps={{ className: "flex-1" }}
          />
        )}
      />
      <Button type="submit" fullWidth className="md:w-auto md:shrink-0 md:px-8">
        Search Jobs
      </Button>
    </form>
  );
}
