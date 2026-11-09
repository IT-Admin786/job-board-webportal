"use client";

import { Control, Controller } from "react-hook-form";

import {
  Badge,
  Checkbox,
  FieldError,
  Input,
  RadioGroup,
} from "@/components/ui";

import { JOB_SCREENING_YES_NO_ANSWER_OPTIONS } from "@/lib/constants";
import { JobScreeningQuestion, JobScreeningSimulation } from "@/lib/schemas";
import { JobScreeningResponseTypeEnum, RadioOption } from "@/lib/types";
import { onlyPositiveInteger } from "@/lib/utils/validation";

interface JobScreeningSimulationQuestionProps {
  index: number;
  question: JobScreeningQuestion;
  control: Control<JobScreeningSimulation>;
}

function getChoiceOptions(question: JobScreeningQuestion): RadioOption[] {
  if (question.responseType === JobScreeningResponseTypeEnum.YES_NO) {
    return JOB_SCREENING_YES_NO_ANSWER_OPTIONS;
  }

  return (question.options ?? []).map((option) => ({
    value: option,
    label: option,
  }));
}

export function JobScreeningSimulationQuestion({
  index,
  question,
  control,
}: JobScreeningSimulationQuestionProps) {
  const questionId = `screening-simulation-question-${index}`;
  const questionLabel = `${index + 1}. ${question.question}`;
  const choiceOptions = getChoiceOptions(question);

  return (
    <li className="flex flex-col gap-3 rounded-lg border border-border p-4">
      <header className="flex items-start justify-between gap-3">
        <p id={questionId} className="text-body-md font-medium">
          {questionLabel}
        </p>
        {question.isEssential && (
          <Badge tone="warning" className="shrink-0">
            Deal Breaker
          </Badge>
        )}
      </header>

      <Controller
        name={`answers.${index}`}
        control={control}
        render={({ field, fieldState }) => {
          const selected = Array.isArray(field.value) ? field.value : [];
          const textValue = typeof field.value === "string" ? field.value : "";

          return (
            <>
              {question.responseType ===
                JobScreeningResponseTypeEnum.NUMERIC && (
                <Input
                  type="number"
                  value={textValue}
                  onChange={(event) => field.onChange(event.target.value)}
                  onBlur={field.onBlur}
                  onKeyDown={onlyPositiveInteger}
                  placeholder="Type a number"
                  autoComplete="off"
                  aria-labelledby={questionId}
                  invalid={fieldState.invalid}
                  className="max-w-48"
                />
              )}

              {(question.responseType === JobScreeningResponseTypeEnum.YES_NO ||
                question.responseType ===
                  JobScreeningResponseTypeEnum.RADIO) && (
                <RadioGroup
                  name={questionId}
                  legend={questionLabel}
                  hideLegend
                  options={choiceOptions}
                  value={textValue}
                  onValueChange={field.onChange}
                />
              )}

              {question.responseType ===
                JobScreeningResponseTypeEnum.CHECKBOX && (
                <ul aria-labelledby={questionId} className="grid gap-1">
                  {choiceOptions.map((option) => (
                    <li key={option.value}>
                      <Checkbox
                        label={option.label}
                        checked={selected.includes(option.value)}
                        onChange={(event) =>
                          field.onChange(
                            event.target.checked
                              ? [...selected, option.value]
                              : selected.filter(
                                  (value) => value !== option.value,
                                ),
                          )
                        }
                      />
                    </li>
                  ))}
                </ul>
              )}

              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </>
          );
        }}
      />
    </li>
  );
}
