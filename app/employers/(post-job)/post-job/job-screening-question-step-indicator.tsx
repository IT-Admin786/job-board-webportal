import { JOB_SCREENING_QUESTION_MODAL_STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface JobScreeningQuestionStepIndicatorProps {
  step: number;
}

export function JobScreeningQuestionStepIndicator({
  step,
}: JobScreeningQuestionStepIndicatorProps) {
  return (
    <nav aria-label="Question progress" className="flex flex-col gap-2">
      <p className="text-body-sm font-medium text-muted-foreground">
        Step {step} of {JOB_SCREENING_QUESTION_MODAL_STEPS.length}
      </p>
      <ol className="grid grid-cols-3 gap-2">
        {JOB_SCREENING_QUESTION_MODAL_STEPS.map(({ label }, index) => {
          const stepNumber = index + 1;
          const isCurrent = stepNumber === step;

          return (
            <li
              key={label}
              aria-current={isCurrent ? "step" : undefined}
              className="flex flex-col gap-1.5"
            >
              <span
                className={cn(
                  "h-1.5 rounded-full bg-muted transition-colors duration-500",
                  stepNumber <= step && "bg-primary",
                )}
              />
              <span
                className={cn(
                  "text-body-sm text-muted-foreground",
                  isCurrent && "font-medium text-foreground",
                )}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
