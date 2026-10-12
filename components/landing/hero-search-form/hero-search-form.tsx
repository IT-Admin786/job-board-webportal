"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { XCircle } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { SearchInput } from "@/components/common";
import { LocationSearchSelect } from "@/components/common/location-search-select";
import { Button, FieldError } from "@/components/ui";

import { JobHomeSearch, jobHomeSearchSchema } from "@/lib/schemas";
import { LocationSelectOption } from "@/lib/types";
import { setLocationAndCoordinates } from "@/lib/utils";
import { useQueryParams } from "@/hooks";

export function HeroSearchForm() {
  const { setParams } = useQueryParams<JobHomeSearch>();
  const [locationOption, setLocationOption] =
    useState<LocationSelectOption | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<JobHomeSearch>({
    resolver: zodResolver(jobHomeSearchSchema),
    defaultValues: {
      search: "",
      coordinates: "",
    },
  });

  const onSubmit = (data: JobHomeSearch) => {
    setParams(data, "/jobs");
  };

  return (
    <form className="space-y-2" onSubmit={handleSubmit(onSubmit)} role="search">
      <div className="flex flex-col gap-3 md:flex-row md:items-center lg:w-full lg:max-w-3xl">
        <Controller
          control={control}
          name="search"
          render={({ field }) => {
            return (
              <SearchInput
                containerClassName="lg:col-span-2 space-y-0"
                aria-label="Job title, keywords, or company"
                placeholder="Job title, keywords, or company"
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
          name="coordinates"
          render={({ field }) => {
            return (
              <div className="space-y-1">
                <LocationSearchSelect
                  name="coordinates"
                  placeholder="City, state, or remote"
                  value={locationOption}
                  onValueChange={setLocationOption}
                  comboInputProps={{ className: "min-w-0" }}
                  onLocationChange={(option) => {
                    setLocationAndCoordinates(option, field.onChange, (label) =>
                      setValue("address", label),
                    );
                  }}
                />
              </div>
            );
          }}
        />

        <Button
          type="submit"
          fullWidth
          className="md:w-auto md:shrink-0 md:px-8"
        >
          Search Jobs
        </Button>
      </div>
      {errors.search?.message ? (
        <FieldError className="mt-1 text-background flex items-center gap-1 justify-center">
          <XCircle size={16} /> {errors.search?.message}
        </FieldError>
      ) : null}
    </form>
  );
}
