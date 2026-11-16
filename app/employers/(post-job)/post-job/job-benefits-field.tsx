"use client";

import { Check, Plus } from "lucide-react";

import { Button } from "@/components/ui";

import { JOB_BENEFIT_LABELS } from "@/lib/constants";
import { JobBenefitEnum } from "@/lib/types";
import { cn } from "@/lib/utils";

interface JobBenefitsFieldProps {
  value: JobBenefitEnum[];
  onChange: (value: JobBenefitEnum[]) => void;
}

/** Benefits as toggleable chips; the picked ones go into the description. */
export function JobBenefitsField({ value, onChange }: JobBenefitsFieldProps) {
  const toggle = (benefit: JobBenefitEnum) =>
    onChange(
      value.includes(benefit)
        ? value.filter((item) => item !== benefit)
        : [...value, benefit],
    );

  return (
    <section aria-label="Benefits" className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h3 className="text-label-md font-semibold text-foreground">
          Benefits
        </h3>
        <p className="text-body-sm text-muted-foreground">
          Pick the perks you offer. Our AI weaves them into your job description
          so educators see what makes your school a great place to work.
        </p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {Object.values(JobBenefitEnum).map((benefit) => {
          const isSelected = value.includes(benefit);

          return (
            <li key={benefit}>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  "rounded-full",
                  isSelected && "border-primary bg-primary-subtle text-primary",
                )}
                aria-pressed={isSelected}
                leadingIcon={
                  isSelected ? (
                    <Check className="size-3.5" aria-hidden="true" />
                  ) : (
                    <Plus className="size-3.5" aria-hidden="true" />
                  )
                }
                onClick={() => toggle(benefit)}
              >
                {JOB_BENEFIT_LABELS[benefit]}
              </Button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
