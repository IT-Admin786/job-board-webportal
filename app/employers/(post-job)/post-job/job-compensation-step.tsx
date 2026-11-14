"use client";

import { DollarSign } from "lucide-react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import {
  ChoiceCardGroup,
  InputWithLabel,
  SelectWithLabel,
} from "@/components/common";
import { Checkbox } from "@/components/ui";

import {
  JOB_CONTRACT_TYPE_OPTIONS,
  JOB_PAYMENT_CYCLE_OPTIONS,
  JOB_SHOW_PAY_BY_OPTIONS,
} from "@/lib/constants";
import { JobCompensation } from "@/lib/schemas";
import { getJobPayLabel } from "@/lib/utils";
import { onlyPositiveFloat, onlyPositiveInteger } from "@/lib/utils/validation";
import { JobBenefitsField } from "./job-benefits-field";
import { PostJobStepHeader } from "./post-job-step-header";

const toPayAmount = (value: string) => (value === "" ? null : Number(value));

export function JobCompensationStep() {
  const { control } = useFormContext<JobCompensation>();
  const compensation = useWatch({ control }) as JobCompensation;

  return (
    <>
      <PostJobStepHeader
        title="Compensation"
        description="Clear pay and benefits attract more qualified applicants."
      />

      <Controller
        name="contractType"
        control={control}
        render={({ field, fieldState }) => (
          <SelectWithLabel
            ref={field.ref}
            label="Employment Type"
            placeholder="Select employment type"
            error={fieldState.error?.message}
            comboboxProps={{
              items: JOB_CONTRACT_TYPE_OPTIONS,
              value:
                JOB_CONTRACT_TYPE_OPTIONS.find(
                  (option) => option.value === field.value,
                ) ?? null,
              onValueChange: (option) => field.onChange(option?.value ?? null),
            }}
            comboInputProps={{ showClear: false }}
          />
        )}
      />

      <Controller
        name="showPayBy"
        control={control}
        render={({ field, fieldState }) => (
          <ChoiceCardGroup
            ref={field.ref}
            label="Pay Type"
            options={JOB_SHOW_PAY_BY_OPTIONS}
            value={field.value}
            onValueChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Controller
          name="minPay"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Minimum Pay"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) =>
                  field.onChange(toPayAmount(event.target.value)),
                type: "number",
                inputMode: "decimal",
                placeholder: "e.g. 40000",
                leadingIcon: <DollarSign size={18} />,
                autoComplete: "off",
                onKeyDown: onlyPositiveFloat,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />
        <Controller
          name="maxPay"
          control={control}
          render={({ field, fieldState }) => (
            <InputWithLabel
              label="Maximum Pay"
              error={fieldState.error?.message}
              inputProps={{
                ...field,
                value: field.value ?? "",
                onChange: (event) =>
                  field.onChange(toPayAmount(event.target.value)),
                type: "number",
                inputMode: "decimal",
                leadingIcon: <DollarSign size={18} />,
                placeholder: "e.g. 60000",
                autoComplete: "off",
                onKeyDown: onlyPositiveFloat,
                invalid: fieldState.invalid,
              }}
            />
          )}
        />
      </div>

      <Controller
        name="paymentCycle"
        control={control}
        render={({ field, fieldState }) => (
          <SelectWithLabel
            ref={field.ref}
            label="Payment Cycle"
            placeholder="Select how often pay is given"
            error={fieldState.error?.message}
            comboboxProps={{
              items: JOB_PAYMENT_CYCLE_OPTIONS,
              value:
                JOB_PAYMENT_CYCLE_OPTIONS.find(
                  (option) => option.value === field.value,
                ) ?? null,
              onValueChange: (option) => field.onChange(option?.value ?? null),
            }}
            comboInputProps={{ showClear: false }}
          />
        )}
      />

      <Controller
        name="expectedHours"
        control={control}
        render={({ field, fieldState }) => (
          <InputWithLabel
            label="Expected Hours per Week"
            containerClassName="sm:max-w-xs"
            error={fieldState.error?.message}
            inputProps={{
              ...field,
              value: field.value ?? "",
              onChange: (event) =>
                field.onChange(
                  event.target.value === "" ? null : Number(event.target.value),
                ),
              type: "number",
              inputMode: "numeric",
              placeholder: "e.g. 40",
              autoComplete: "off",
              onKeyDown: onlyPositiveInteger,
              invalid: fieldState.invalid,
            }}
          />
        )}
      />

      <Controller
        name="doNotDisclosePay"
        control={control}
        render={({ field }) => (
          <Checkbox
            label="Don't show the pay to candidates"
            checked={field.value}
            onChange={(event) => field.onChange(event.target.checked)}
          />
        )}
      />

      <aside
        aria-label="Pay preview"
        className="flex flex-col gap-1 rounded-lg border border-border bg-muted p-4"
      >
        <p className="text-label-sm text-muted-foreground">
          Candidates will see:
        </p>
        <p className="text-heading-sm font-semibold text-foreground">
          {getJobPayLabel(compensation)}
        </p>
      </aside>

      <Controller
        name="benefits"
        control={control}
        render={({ field }) => (
          <JobBenefitsField value={field.value} onChange={field.onChange} />
        )}
      />
    </>
  );
}
