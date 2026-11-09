"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";

import {
  InfoTooltip,
  StepperProgressLine,
  StepperSteps,
  TextareaWithLabel,
} from "@/components/common";
import { useStepper } from "@/components/context";
import {
  Badge,
  Button,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui";

import {
  JOB_SCREENING_QUESTION_MAX_LENGTH,
  JOB_SCREENING_QUESTION_MODAL_STEPS,
  JOB_SCREENING_QUESTION_TEMPLATE_LABELS,
} from "@/lib/constants";
import {
  JobScreeningQuestion,
  jobScreeningQuestionSchema,
} from "@/lib/schemas";
import { JobScreeningQuestionTemplateEnum } from "@/lib/types";
import { cn } from "@/lib/utils";
import { JobScreeningQuestionAnswerStep } from "./job-screening-question-answer-step";
import { JobScreeningQuestionDealBreakerStep } from "./job-screening-question-deal-breaker-step";

interface JobScreeningQuestionFormProps {
  defaultValues: JobScreeningQuestion;
  isEdit: boolean;
  onSave: (question: JobScreeningQuestion) => Promise<void>;
}

const STEP_FIELDS: (keyof JobScreeningQuestion)[][] = [
  ["question"],
  [
    "responseType",
    "idealAnswer",
    "isRange",
    "minValue",
    "maxValue",
    "options",
    "idealAnswers",
  ],
  ["isEssential"],
];
const STEP_LABELS = JOB_SCREENING_QUESTION_MODAL_STEPS.map(
  ({ label }) => label,
);
const TOTAL_STEPS = STEP_LABELS.length;

export function JobScreeningQuestionForm({
  defaultValues,
  isEdit,
  onSave,
}: JobScreeningQuestionFormProps) {
  const form = useForm<JobScreeningQuestion>({
    resolver: zodResolver(jobScreeningQuestionSchema),
    defaultValues,
  });
  const {
    control,
    handleSubmit,
    trigger,
    formState: { isSubmitting },
  } = form;
  const { step, setStep } = useStepper();
  const [isGoingBack, setIsGoingBack] = useState(false);
  const stepTopRef = useRef<HTMLDivElement>(null);

  const operation = isEdit ? "Update" : "Add";
  const { template } = defaultValues;
  const isCustom =
    !template || template === JobScreeningQuestionTemplateEnum.CUSTOM;
  const isLastStep = step === TOTAL_STEPS;
  const currentStep = JOB_SCREENING_QUESTION_MODAL_STEPS[step - 1];
  const stepDescription =
    isCustom && currentStep.customDescription
      ? currentStep.customDescription
      : currentStep.description;
  const isDescriptionInTooltip =
    currentStep.isDescriptionInTooltip ||
    (isCustom && currentStep.isCustomDescriptionInTooltip);

  const goToStep = (nextStep: number) => {
    setIsGoingBack(nextStep < step);
    setStep(nextStep);
    requestAnimationFrame(() =>
      stepTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      }),
    );
  };

  const onFormSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.stopPropagation();

    if (isLastStep) {
      await handleSubmit(onSave)(event);
      return;
    }

    event.preventDefault();

    if (await trigger(STEP_FIELDS[step - 1], { shouldFocus: true })) {
      goToStep(step + 1);
    }
  };

  const questionStep = (
    <div className="flex flex-col gap-3">
      {template && !isCustom && (
        <Badge tone="primary" className="w-fit">
          Starting from: {JOB_SCREENING_QUESTION_TEMPLATE_LABELS[template]}
        </Badge>
      )}
      <Controller
        name="question"
        control={control}
        render={({ field, fieldState }) => (
          <TextareaWithLabel
            label={`Question (${field.value.length}/${JOB_SCREENING_QUESTION_MAX_LENGTH})`}
            required
            error={fieldState.error?.message}
            textareaProps={{
              ...field,
              placeholder:
                "e.g. Do you hold a valid state teaching certificate?",
              maxLength: JOB_SCREENING_QUESTION_MAX_LENGTH,
              autoComplete: "off",
            }}
          />
        )}
      />
    </div>
  );

  return (
    <>
      <div ref={stepTopRef} className="scroll-mt-6">
        <DialogHeader>
          <DialogTitle>{operation} Screening Question</DialogTitle>
          <DialogDescription>
            Three short steps: the question, the answer you are looking for, and
            how much it counts.
          </DialogDescription>
        </DialogHeader>
      </div>

      <StepperProgressLine
        stepLabels={STEP_LABELS}
        ariaLabel="Question progress"
      />

      <FormProvider {...form}>
        <form className="flex flex-col gap-6" onSubmit={onFormSubmit}>
          <div
            key={step}
            className={cn(
              "flex flex-col gap-6 duration-500 animate-in fade-in motion-reduce:animate-none",
              isGoingBack ? "slide-in-from-left-12" : "slide-in-from-right-12",
            )}
          >
            <header className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-heading-sm font-semibold">
                  {currentStep.title}
                </h3>
                {isDescriptionInTooltip && (
                  <InfoTooltip
                    content={stepDescription}
                    ariaLabel="About this step"
                  />
                )}
              </div>
              {!isDescriptionInTooltip && (
                <p className="text-body-md text-muted-foreground">
                  {stepDescription}
                </p>
              )}
            </header>

            <StepperSteps
              stepLength={TOTAL_STEPS}
              steps={[
                questionStep,
                <JobScreeningQuestionAnswerStep
                  key="answer"
                  isCustom={isCustom}
                />,
                <JobScreeningQuestionDealBreakerStep key="deal-breaker" />,
              ]}
            />
          </div>

          <DialogFooter className={cn(step > 1 && "sm:justify-between")}>
            {step > 1 && (
              <Button
                variant="secondary"
                disabled={isSubmitting}
                onClick={() => goToStep(step - 1)}
              >
                Back
              </Button>
            )}
            <Button type="submit" loading={isSubmitting}>
              {isLastStep
                ? `${operation} Question`
                : `Continue to ${STEP_LABELS[step]}`}
            </Button>
          </DialogFooter>
        </form>
      </FormProvider>
    </>
  );
}
