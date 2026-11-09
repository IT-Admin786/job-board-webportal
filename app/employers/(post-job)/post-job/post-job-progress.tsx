import { Check } from "lucide-react";

import { PostJobStepEnum } from "@/lib/types";
import { cn, formatEnumKey, getEnumEntries } from "@/lib/utils";

interface PostJobProgressProps {
  step: number;
  disabled: boolean;
  orientation: "horizontal" | "vertical";
  onStepClick: (step: number) => void;
  className?: string;
}

const STEPS = getEnumEntries(PostJobStepEnum);

export function PostJobProgress({
  step: currentStep,
  disabled,
  orientation,
  onStepClick,
  className,
}: PostJobProgressProps) {
  const isVertical = orientation === "vertical";

  return (
    <nav aria-label="Post a Job progress" className={className}>
      <ol
        className={cn("flex", isVertical ? "flex-col" : "w-full items-start")}
      >
        {STEPS.map(([key, stepNumber]) => {
          const label = formatEnumKey(key);
          const isComplete = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          const isLast = stepNumber === STEPS.length;

          return (
            <li
              key={label}
              className={cn(
                "relative",
                isVertical ? "flex gap-3" : "flex flex-1 flex-col items-center",
              )}
            >
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bg-border",
                    isVertical
                      ? "top-9 bottom-1 left-4 w-0.5 -translate-x-1/2"
                      : "top-4 left-1/2 h-0.5 w-full",
                    isComplete && "bg-primary",
                  )}
                />
              )}
              <button
                type="button"
                disabled={disabled || isCurrent}
                aria-current={isCurrent ? "step" : undefined}
                onClick={() => onStepClick(stepNumber)}
                className={cn(
                  "group relative flex disabled:cursor-default",
                  isVertical
                    ? "items-start gap-3 pb-8 text-left"
                    : "flex-col items-center gap-2 text-center",
                  isVertical && isLast && "pb-0",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-border-strong bg-card text-body-md font-medium text-muted-foreground transition-colors group-hover:border-primary group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2",
                    isComplete &&
                      "border-primary bg-primary text-primary-foreground",
                    isCurrent && "border-primary font-bold text-primary",
                  )}
                >
                  {isComplete ? (
                    <Check className="size-4" aria-label="Completed" />
                  ) : (
                    stepNumber
                  )}
                </span>
                <span
                  className={cn(
                    "text-muted-foreground",
                    isVertical ? "pt-1.5 text-body-md" : "text-label-sm",
                    !isVertical && !isCurrent && "max-sm:sr-only",
                    isCurrent && "font-semibold text-foreground",
                  )}
                >
                  {label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
