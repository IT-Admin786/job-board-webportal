import type { ApplicationTimelineStep } from "@/lib/types";
import { cn } from "@/lib/utils";

interface CandidateApplicationTimelineProps {
  steps: ApplicationTimelineStep[];
}

export function CandidateApplicationTimeline({
  steps,
}: CandidateApplicationTimelineProps) {
  return (
    <ol className="flex flex-col" role="list">
      {steps.map((step, index) => {
        const isPending = step.state === "pending";
        const nextStep = steps.at(index + 1);

        return (
          <li
            key={step.id}
            aria-current={step.state === "current" ? "step" : undefined}
            className="flex gap-4"
          >
            <span aria-hidden="true" className="flex flex-col items-center">
              <span
                className={cn(
                  "mt-1.5 size-2.5 shrink-0 rounded-full",
                  isPending ? "border-2 border-border bg-card" : "bg-primary",
                )}
              />
              {nextStep && (
                <span
                  className={cn(
                    "my-1 w-0.5 flex-1",
                    nextStep.state === "pending" ? "bg-border" : "bg-primary",
                  )}
                />
              )}
            </span>

            <div className={cn("flex flex-col gap-1", nextStep && "pb-6")}>
              <p
                className={cn(
                  "text-body-md font-semibold",
                  isPending ? "text-muted-foreground" : "text-foreground",
                )}
              >
                {step.title}
              </p>
              <p className="text-label-sm text-muted-foreground">
                {step.timestampLabel ?? "Pending"}
              </p>
              {step.description && (
                <p className="text-body-sm text-muted-foreground">
                  {step.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
