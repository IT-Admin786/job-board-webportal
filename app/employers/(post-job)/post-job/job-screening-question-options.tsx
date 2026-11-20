"use client";

import { Controller, useFormContext, useWatch } from "react-hook-form";

import { JobScreeningQuestion } from "@/lib/schemas";
import { JobScreeningOptionsField } from "./job-screening-options-field";

export function JobScreeningQuestionOptions() {
  const {
    control,
    register,
    setValue,
    formState: { errors },
  } = useFormContext<JobScreeningQuestion>();
  const idealAnswers = useWatch({ control, name: "idealAnswers" });

  return (
    <Controller
      name="options"
      control={control}
      render={({ field }) => (
        <JobScreeningOptionsField
          options={field.value ?? []}
          idealAnswers={idealAnswers ?? []}
          onOptionsChange={field.onChange}
          onIdealAnswersChange={(answers) =>
            setValue("idealAnswers", answers, { shouldDirty: true })
          }
          error={errors.options?.message ?? errors.idealAnswers?.message}
          optionErrors={(field.value ?? []).map(
            (_, index) => errors.options?.[index]?.message,
          )}
          getOptionRef={(index) => register(`options.${index}`).ref}
        />
      )}
    />
  );
}
