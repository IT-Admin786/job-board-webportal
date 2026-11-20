"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui";

import {
  JobScreeningQuestion,
  JobScreeningSimulationResult,
  jobScreeningSimulationSchema,
  JobScreeningSimulation as JobScreeningSimulationValues,
} from "@/lib/schemas";
import {
  getJobScreeningSimulationDefaultValues,
  getJobScreeningSimulationResult,
} from "@/lib/utils";
import { JobScreeningSimulationQuestion } from "./job-screening-simulation-question";
import { JobScreeningSimulationResults } from "./job-screening-simulation-results";

interface JobScreeningSimulationProps {
  questions: JobScreeningQuestion[];
  onExit: () => void;
}

export function JobScreeningSimulation({
  questions,
  onExit,
}: JobScreeningSimulationProps) {
  const formId = useId();
  const [result, setResult] = useState<JobScreeningSimulationResult | null>(
    null,
  );
  const { control, handleSubmit, reset } =
    useForm<JobScreeningSimulationValues>({
      mode: "onChange",
      resolver: zodResolver(jobScreeningSimulationSchema),
      defaultValues: getJobScreeningSimulationDefaultValues(questions),
    });

  const onSubmit = ({ answers }: JobScreeningSimulationValues) => {
    setResult(getJobScreeningSimulationResult(questions, answers));
  };

  const onRunAgain = () => {
    reset(getJobScreeningSimulationDefaultValues(questions));
    setResult(null);
  };

  return (
    <section
      aria-label="Try out screening questions"
      className="flex flex-col gap-4"
    >
      <header className="sticky top-0 z-10 -mx-4 flex flex-col gap-2 border-b border-border bg-card px-4 py-4 sm:-mx-6 sm:px-6 md:-mx-8 md:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-heading-lg font-bold text-foreground">
            {result ? "Simulation Outcome" : "Try Out Questions"}
          </h2>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button
              variant="secondary"
              leadingIcon={<ArrowLeft className="size-4" />}
              onClick={onExit}
            >
              Back to Questions
            </Button>
            {result ? (
              <Button
                leadingIcon={<RotateCcw className="size-4" />}
                onClick={onRunAgain}
              >
                Try Different Answers
              </Button>
            ) : (
              <Button type="submit" form={formId}>
                See the Outcome
              </Button>
            )}
          </div>
        </div>
        <p className="text-body-md text-muted-foreground">
          {result
            ? "Here is how an applicant who gave these answers would be screened for this job."
            : "Fill in the answers an applicant might give. When you finish, you will see whether that applicant would be shortlisted, and why. Nothing you enter here is saved or sent to anyone."}
        </p>
      </header>

      {result ? (
        <JobScreeningSimulationResults result={result} />
      ) : (
        <form id={formId} onSubmit={handleSubmit(onSubmit)}>
          <ol className="flex flex-col gap-3">
            {questions.map((question, index) => (
              <JobScreeningSimulationQuestion
                key={index}
                index={index}
                question={question}
                control={control}
              />
            ))}
          </ol>
        </form>
      )}
    </section>
  );
}
