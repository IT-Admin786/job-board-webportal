"use client";

import { Plus } from "lucide-react";
import { useRef, type Ref } from "react";

import {
  Button,
  FieldDescription,
  FieldError,
  FieldSet,
} from "@/components/ui";

import {
  JOB_SCREENING_MAX_OPTIONS,
  JOB_SCREENING_MIN_OPTIONS,
} from "@/lib/constants";
import { JobScreeningOptionRow } from "./job-screening-option-row";

interface JobScreeningOptionsFieldProps {
  options: string[];
  idealAnswers: string[];
  onOptionsChange: (options: string[]) => void;
  onIdealAnswersChange: (idealAnswers: string[]) => void;
  error?: string;
  optionErrors?: (string | undefined)[];
  getOptionRef?: (index: number) => Ref<HTMLInputElement>;
}

export function JobScreeningOptionsField({
  options,
  idealAnswers,
  onOptionsChange,
  onIdealAnswersChange,
  error,
  optionErrors,
  getOptionRef,
}: JobScreeningOptionsFieldProps) {
  const optionListRef = useRef<HTMLOListElement>(null);
  const canRemoveOption = options.length > JOB_SCREENING_MIN_OPTIONS;
  const canAddOption = options.length < JOB_SCREENING_MAX_OPTIONS;

  const updateOption = (index: number, value: string) => {
    const previousValue = options[index];

    onOptionsChange(
      options.map((option, optionIndex) =>
        optionIndex === index ? value : option,
      ),
    );

    if (idealAnswers.includes(previousValue)) {
      onIdealAnswersChange(
        value.trim()
          ? idealAnswers.map((answer) =>
              answer === previousValue ? value : answer,
            )
          : idealAnswers.filter((answer) => answer !== previousValue),
      );
    }
  };

  const addOption = () => {
    onOptionsChange([...options, ""]);
    requestAnimationFrame(() => {
      const optionList = optionListRef.current;

      optionList?.scrollTo({
        top: optionList.scrollHeight,
        behavior: "smooth",
      });
    });
  };

  const toggleIdealAnswer = (option: string, isChecked: boolean) => {
    onIdealAnswersChange(
      isChecked
        ? [...idealAnswers, option]
        : idealAnswers.filter((answer) => answer !== option),
    );
  };

  return (
    <FieldSet className="gap-2">
      <legend className="text-label-md font-semibold text-foreground">
        Options<span className="ml-0.5 text-destructive">*</span>
      </legend>
      <FieldDescription>
        Write each choice applicants can pick. Then tick the box beside every
        choice that counts as an ideal answer.
      </FieldDescription>

      <ol
        ref={optionListRef}
        className="scrollbar-thin grid max-h-72 gap-2 overflow-auto p-1 pr-2"
      >
        {options.map((option, index) => (
          <JobScreeningOptionRow
            key={index}
            index={index}
            option={option}
            isChecked={idealAnswers.includes(option)}
            canRemove={canRemoveOption && !idealAnswers.includes(option)}
            error={optionErrors?.[index]}
            inputRef={getOptionRef?.(index)}
            onOptionChange={(value) => updateOption(index, value)}
            onCheckedChange={(isChecked) =>
              toggleIdealAnswer(option, isChecked)
            }
            onRemove={() =>
              onOptionsChange(
                options.filter((_, optionIndex) => optionIndex !== index),
              )
            }
          />
        ))}
      </ol>

      <Button
        variant="ghost"
        size="sm"
        className="w-fit rounded-full"
        leadingIcon={<Plus className="size-3.5" />}
        disabled={!canAddOption}
        onClick={addOption}
      >
        Add Option
      </Button>

      {error && <FieldError>{error}</FieldError>}
    </FieldSet>
  );
}
