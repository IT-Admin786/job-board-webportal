"use client";

import { useId } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { Checkbox } from "@/components/ui";

import { JobScreeningQuestion } from "@/lib/schemas";
import { cn } from "@/lib/utils";

interface JobScreeningEssentialFieldProps {
  className?: string;
}

export function JobScreeningEssentialField({
  className,
}: JobScreeningEssentialFieldProps) {
  const { control } = useFormContext<JobScreeningQuestion>();
  const descriptionId = useId();

  return (
    <Controller
      name="isEssential"
      control={control}
      render={({ field }) => (
        <div className={cn("flex flex-col gap-1", className)}>
          <Checkbox
            label="This is an essential question"
            aria-describedby={descriptionId}
            className="w-fit"
            checked={field.value}
            onChange={(event) => field.onChange(event.target.checked)}
          />
          <p id={descriptionId} className="text-body-sm text-muted-foreground">
            Candidates that do not match the criteria, will be automatically
            rejected.
          </p>
        </div>
      )}
    />
  );
}
