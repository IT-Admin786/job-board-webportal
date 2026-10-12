"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { SearchInput } from "@/components/common";
import { Button } from "@/components/ui";

import {
  JobApplicationSearch,
  jobApplicationSearchSchema,
} from "@/lib/schemas";

type JobApplicationSearchFormProps = {
  onSubmit: (data: JobApplicationSearch) => void;
};

export function ApplicationSearchForm({
  onSubmit,
}: JobApplicationSearchFormProps) {
  const { control, handleSubmit } = useForm<JobApplicationSearch>({
    resolver: zodResolver(jobApplicationSearchSchema),
    defaultValues: {
      applicationId: "",
    },
  });

  return (
    <section
      aria-labelledby="application-search-heading"
      className="w-full lg:w-auto lg:min-w-lg"
    >
      <form
        className="flex w-full flex-col gap-3 sm:flex-row sm:items-start"
        onSubmit={handleSubmit(onSubmit)}
        role="search"
        aria-label="Job application search"
      >
        <Controller
          control={control}
          name="applicationId"
          render={({ field, fieldState: { error } }) => (
            <SearchInput
              containerClassName="flex-1 space-y-1"
              aria-label="Application ID"
              placeholder="Enter your application ID"
              error={error?.message}
              isNotEmpty={Boolean(field.value)}
              {...field}
              onClear={() => {
                field.onChange("");
              }}
            />
          )}
        />

        <Button type="submit" className="sm:shrink-0 sm:px-8">
          Search
        </Button>
      </form>
    </section>
  );
}
