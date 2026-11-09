"use client";

import { Controller, useFormContext } from "react-hook-form";

import { ChoiceCardGroup } from "@/components/common";

import {
  JOB_SCREENING_DEAL_BREAKER_OPTIONS,
  JOB_SCREENING_RESPONSE_TYPE_LABELS,
} from "@/lib/constants";
import { JobScreeningQuestion } from "@/lib/schemas";
import { JobScreeningYesNoAnswerEnum } from "@/lib/types";
import { getJobScreeningIdealAnswerLabel } from "@/lib/utils";

export function JobScreeningQuestionDealBreakerStep() {
  const { control, getValues } = useFormContext<JobScreeningQuestion>();
  const question = getValues();

  return (
    <div className="flex flex-col gap-6">
      <Controller
        name="isEssential"
        control={control}
        render={({ field, fieldState }) => (
          <ChoiceCardGroup
            ref={field.ref}
            ariaLabel="Is this question a deal breaker?"
            options={JOB_SCREENING_DEAL_BREAKER_OPTIONS}
            value={
              field.value
                ? JobScreeningYesNoAnswerEnum.YES
                : JobScreeningYesNoAnswerEnum.NO
            }
            onValueChange={(answer) =>
              field.onChange(answer === JobScreeningYesNoAnswerEnum.YES)
            }
            error={fieldState.error?.message}
          />
        )}
      />

      <section aria-label="Question summary">
        <dl className="grid gap-4 rounded-lg border border-border bg-muted p-4 text-body-sm sm:grid-cols-2">
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">Question</dt>
            <dd className="font-medium">{question.question}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">How Applicants Answer</dt>
            <dd className="font-medium">
              {JOB_SCREENING_RESPONSE_TYPE_LABELS[question.responseType]}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Ideal Answer</dt>
            <dd className="font-medium">
              {getJobScreeningIdealAnswerLabel(question)}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
