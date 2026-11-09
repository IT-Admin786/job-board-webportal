import { CircleCheck, CircleX } from "lucide-react";

import { Badge } from "@/components/ui";

import { JobScreeningSimulationResult } from "@/lib/schemas";
import {
  cn,
  getJobScreeningAnswerLabel,
  getJobScreeningIdealAnswerLabel,
} from "@/lib/utils";

interface JobScreeningSimulationResultsProps {
  result: JobScreeningSimulationResult;
}

export function JobScreeningSimulationResults({
  result,
}: JobScreeningSimulationResultsProps) {
  const { results, matchedCount, totalCount, score, isShortlisted } = result;
  const missedDealBreakerCount = results.filter(
    ({ question, isMatch }) => question.isEssential && !isMatch,
  ).length;

  return (
    <div className="flex flex-col gap-4">
      <section
        aria-label="Simulation outcome"
        className={cn(
          "flex items-start gap-3 rounded-lg border p-5",
          isShortlisted
            ? "border-success bg-success-subtle"
            : "border-destructive bg-destructive-subtle",
        )}
      >
        {isShortlisted ? (
          <CircleCheck className="size-6 shrink-0 text-success" />
        ) : (
          <CircleX className="size-6 shrink-0 text-destructive" />
        )}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-heading-sm font-semibold">
              {isShortlisted
                ? "This applicant will be shortlisted"
                : "This applicant will not be shortlisted"}
            </p>
            <p className="text-body-sm text-muted-foreground">
              {isShortlisted
                ? "They gave the ideal answer to every deal breaker question."
                : `They did not give the ideal answer to ${missedDealBreakerCount} deal breaker ${missedDealBreakerCount === 1 ? "question" : "questions"}. Missing a deal breaker keeps an applicant off the shortlist, however well they answer the rest.`}
            </p>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-border pt-4">
            <p className="text-body-sm text-muted-foreground">Match Score</p>
            <p className="text-heading-lg font-semibold">{score}%</p>
            <p className="text-body-sm text-muted-foreground">
              {matchedCount} of {totalCount} answers match the ideal answer
            </p>
          </div>
        </div>
      </section>

      <ol className="flex flex-col gap-3">
        {results.map(({ question, answer, isMatch }, index) => (
          <li
            key={index}
            className="flex gap-3 rounded-lg border border-border p-4"
          >
            {isMatch ? (
              <CircleCheck className="mt-0.5 size-5 shrink-0 text-success" />
            ) : (
              <CircleX className="mt-0.5 size-5 shrink-0 text-destructive" />
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <header className="flex items-start justify-between gap-3">
                <p className="text-body-md font-medium">
                  {index + 1}. {question.question}
                </p>
                {question.isEssential && (
                  <Badge tone="warning" className="shrink-0">
                    Deal Breaker
                  </Badge>
                )}
              </header>

              <p
                className={cn(
                  "text-body-sm font-medium",
                  isMatch ? "text-success" : "text-destructive",
                )}
              >
                {isMatch
                  ? "Matches the ideal answer"
                  : "Does not match the ideal answer"}
                {question.isEssential &&
                  !isMatch &&
                  ". Because this is a deal breaker, the applicant will not be shortlisted."}
              </p>

              <dl className="grid gap-3 text-body-sm sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">
                    Applicant&apos;s Answer
                  </dt>
                  <dd>{getJobScreeningAnswerLabel(question, answer)}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Ideal Answer</dt>
                  <dd>{getJobScreeningIdealAnswerLabel(question)}</dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
