import { ClipboardList } from "lucide-react";
import { Controller, useFormContext } from "react-hook-form";

import { DatePicker } from "@/components/common";
import {
  Card,
  CardHeader,
  Checkbox,
  FieldError,
  Input,
  RadioGroup,
} from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import { SCREENING_BOOLEAN_ANSWER_OPTIONS } from "@/lib/constants/job-applications";
import {
  ApiApplicantScreeningQuestion,
  JobApplication,
  JobApplicationInput,
} from "@/lib/schemas";
import { ScreeningQuestionInputTypeEnum } from "@/lib/types";
import { safeDateFormat, safeDateParse } from "@/lib/utils";
import { onlyPositiveFloat } from "@/lib/utils/validation";

interface JobApplicationScreeningQuestionsProps {
  questions: ApiApplicantScreeningQuestion[];
}

export function JobApplicationScreeningQuestions({
  questions,
}: JobApplicationScreeningQuestionsProps) {
  return (
    <Card
      as="section"
      aria-labelledby="screening-questions-heading"
      className="space-y-6 w-full"
    >
      <header>
        <CardHeader
          id="screening-questions-heading"
          className="flex items-center gap-2"
        >
          <ClipboardList size={20} aria-hidden /> Screening Questions
        </CardHeader>
        <p className="text-muted-foreground">
          Answer a few questions from the employer about this role.
        </p>
      </header>

      <ol className="flex flex-col gap-4">
        {questions.map((question, index) => (
          <JobApplicationScreeningQuestion
            key={question.jobScreeningQuestionId}
            index={index}
            question={question}
          />
        ))}
      </ol>
    </Card>
  );
}

interface JobApplicationScreeningQuestionProps {
  index: number;
  question: ApiApplicantScreeningQuestion;
}

function JobApplicationScreeningQuestion({
  index,
  question,
}: JobApplicationScreeningQuestionProps) {
  const {
    control,
    formState: { isSubmitting },
  } = useFormContext<JobApplicationInput, unknown, JobApplication>();
  const questionId = `screening-question-${question.jobScreeningQuestionId}`;
  const questionLabel = `${index + 1}. ${question.question}`;
  const { questionInputType } = question;

  return (
    <li className="flex flex-col gap-3 rounded-lg border border-border p-4">
      <p id={questionId} className="text-body-md font-medium">
        {questionLabel}
        {question.isRequired && (
          <span className="text-destructive" aria-hidden>
            {" "}
            *
          </span>
        )}
      </p>

      {questionInputType === ScreeningQuestionInputTypeEnum.CHECKBOX ? (
        <Controller
          control={control}
          name={`screeningAnswers.${index}.values`}
          render={({ field, fieldState }) => {
            const selected = field.value ?? [];

            return (
              <>
                <ul aria-labelledby={questionId} className="grid gap-1">
                  {question.options.map((option) => (
                    <li key={option.jobScreeningQuestionOptionId}>
                      <Checkbox
                        label={option.label}
                        disabled={isSubmitting}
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
                {fieldState.error?.message && (
                  <FieldError>{fieldState.error.message}</FieldError>
                )}
              </>
            );
          }}
        />
      ) : (
        <Controller
          control={control}
          name={`screeningAnswers.${index}.value`}
          render={({ field, fieldState }) => (
            <>
              {questionInputType === ScreeningQuestionInputTypeEnum.NUMERIC && (
                <Input
                  ref={field.ref}
                  type="number"
                  value={field.value ?? ""}
                  onChange={(event) => field.onChange(event.target.value)}
                  onBlur={field.onBlur}
                  onKeyDown={onlyPositiveFloat}
                  placeholder="Type a number"
                  autoComplete="off"
                  aria-labelledby={questionId}
                  disabled={isSubmitting}
                  invalid={fieldState.invalid}
                  className="max-w-48"
                />
              )}

              {questionInputType === ScreeningQuestionInputTypeEnum.DATE && (
                <DatePicker
                  ref={field.ref}
                  selected={
                    safeDateParse(field.value, DateFormat.DATE_IN_Y_M_D) ??
                    undefined
                  }
                  onSelect={(date) =>
                    field.onChange(
                      safeDateFormat(date, DateFormat.DATE_IN_Y_M_D, null) ??
                        "",
                    )
                  }
                  placeholder="Select a date"
                  disabled={isSubmitting}
                  fieldClassName="max-w-64"
                />
              )}

              {(questionInputType === ScreeningQuestionInputTypeEnum.BOOLEAN ||
                questionInputType === ScreeningQuestionInputTypeEnum.RADIO) && (
                <RadioGroup
                  name={questionId}
                  legend={questionLabel}
                  hideLegend
                  orientation={
                    questionInputType === ScreeningQuestionInputTypeEnum.BOOLEAN
                      ? "horizontal"
                      : "vertical"
                  }
                  options={
                    questionInputType === ScreeningQuestionInputTypeEnum.BOOLEAN
                      ? SCREENING_BOOLEAN_ANSWER_OPTIONS
                      : question.options
                  }
                  value={field.value ?? ""}
                  disabled={isSubmitting}
                  onValueChange={field.onChange}
                />
              )}

              {fieldState.error?.message && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </>
          )}
        />
      )}
    </li>
  );
}
