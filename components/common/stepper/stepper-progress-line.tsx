import { useStepper } from "@/components/context";

import { cn } from "@/lib/utils";

interface StepperProgressLineProps {
  stepLabels: string[];
  ariaLabel?: string;
  className?: string;
}

/** Segmented progress bar with a label under each step. */
export function StepperProgressLine({
  stepLabels,
  ariaLabel = "Progress",
  className,
}: StepperProgressLineProps) {
  const { step: currentStep, isInitialized } = useStepper();

  if (!isInitialized) {
    throw new Error("StepperProgressLine must be used within StepperProvider");
  }

  return (
    <nav
      aria-label={ariaLabel}
      className={cn("flex flex-col gap-2", className)}
    >
      <p className="text-body-sm font-medium text-muted-foreground">
        Step {currentStep} of {stepLabels.length}
      </p>
      <ol className="flex gap-2">
        {stepLabels.map((label, index) => {
          const step = index + 1;
          const isCurrent = step === currentStep;

          return (
            <li
              key={label}
              aria-current={isCurrent ? "step" : undefined}
              className="flex flex-1 flex-col gap-1.5"
            >
              <span
                className={cn(
                  "h-1.5 rounded-full bg-muted transition-colors duration-500",
                  step <= currentStep && "bg-primary",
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
