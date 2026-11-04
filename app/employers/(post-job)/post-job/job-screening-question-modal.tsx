"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormEvent, useRef, useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";

import { InfoTooltip, TextareaWithLabel } from "@/components/common";
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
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
import {
  JobScreeningQuestionTemplateEnum,
  ModalPropsWithoutChildren,
} from "@/lib/types";
import { cn, focusFirstInvalidField } from "@/lib/utils";
import { JobScreeningQuestionAnswerStep } from "./job-screening-question-answer-step";
import { JobScreeningQuestionDealBreakerStep } from "./job-screening-question-deal-breaker-step";
import { JobScreeningQuestionStepIndicator } from "./job-screening-question-step-indicator";
import { PostJobField } from "./post-job-field";

interface JobScreeningQuestionModalProps extends ModalPropsWithoutChildren {
  defaultValues: JobScreeningQuestion;
  isEdit: boolean;
  onSave: (question: JobScreeningQuestion) => void;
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
const TOTAL_STEPS = JOB_SCREENING_QUESTION_MODAL_STEPS.length;

export function JobScreeningQuestionModal({
  isOpen,
  onClose,
  defaultValues,
  isEdit,
  onSave,
}: JobScreeningQuestionModalProps) {
  const form = useForm<JobScreeningQuestion>({
    resolver: zodResolver(jobScreeningQuestionSchema),
    defaultValues,
  });
  const { control, handleSubmit, trigger } = form;
  const [step, setStep] = useState(1);
  const [isGoingBack, setIsGoingBack] = useState(false);
  const stepTopRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const focusFirstError = () =>
    focusFirstInvalidField(formRef.current, form.formState.errors);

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

  const onSubmit = (question: JobScreeningQuestion) => {
    onSave(question);
    onClose();
  };

  const onFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.stopPropagation();

    if (isLastStep) {
      await handleSubmit(onSubmit, focusFirstError)(event);
      return;
    }

    event.preventDefault();

    if (await trigger(STEP_FIELDS[step - 1])) {
      goToStep(step + 1);
    } else {
      focusFirstError();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-11/12 max-w-2xl gap-6 overflow-y-auto">
        <div ref={stepTopRef} className="scroll-mt-6">
          <DialogHeader>
            <DialogTitle>{operation} Screening Question</DialogTitle>
            <DialogDescription>
              Three short steps: the question, the answer you are looking for,
              and how much it counts.
            </DialogDescription>
          </DialogHeader>
        </div>

        <JobScreeningQuestionStepIndicator step={step} />

        <FormProvider {...form}>
          <form
            ref={formRef}
            className="flex flex-col gap-6"
            onSubmit={onFormSubmit}
          >
            <div
              key={step}
              className={cn(
                "flex flex-col gap-6 duration-500 animate-in fade-in motion-reduce:animate-none",
                isGoingBack
                  ? "slide-in-from-left-12"
                  : "slide-in-from-right-12",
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

              {step === 1 && (
                <div className="flex flex-col gap-3">
                  {template && !isCustom && (
                    <Badge tone="primary" className="w-fit">
                      Starting from:{" "}
                      {JOB_SCREENING_QUESTION_TEMPLATE_LABELS[template]}
                    </Badge>
                  )}
                  <PostJobField name="question">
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
                  </PostJobField>
                </div>
              )}

              {step === 2 && (
                <JobScreeningQuestionAnswerStep isCustom={isCustom} />
              )}

              {step === 3 && <JobScreeningQuestionDealBreakerStep />}
            </div>

            <DialogFooter className={cn(step > 1 && "sm:justify-between")}>
              {step > 1 && (
                <Button variant="secondary" onClick={() => goToStep(step - 1)}>
                  Back
                </Button>
              )}
              <Button type="submit">
                {isLastStep
                  ? `${operation} Question`
                  : `Continue to ${JOB_SCREENING_QUESTION_MODAL_STEPS[step].label}`}
              </Button>
            </DialogFooter>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
