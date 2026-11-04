"use client";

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
import { onlyPositiveFloat } from "@/lib/utils/validation";
import { PostJobField } from "./post-job-field";
import { PostJobStepHeader } from "./post-job-step-header";

const toPayAmount = (value: string) => (value === "" ? null : Number(value));

export function JobCompensationStep() {
  const { control } = useFormContext<JobCompensation>();
  const compensation = useWatch({ control }) as JobCompensation;

  return (
    <>
      <PostJobStepHeader
        title="Compensation"
        description="Clear pay information attracts more qualified applicants."
      />

      <PostJobField name="contractType">
        <Controller
          name="contractType"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="Employment Type"
              placeholder="Select employment type"
              error={fieldState.error?.message}
              comboboxProps={{
                items: JOB_CONTRACT_TYPE_OPTIONS,
                value:
                  JOB_CONTRACT_TYPE_OPTIONS.find(
                    (option) => option.value === field.value,
                  ) ?? null,
                onValueChange: (option) =>
                  field.onChange(option?.value ?? null),
              }}
              comboInputProps={{ showClear: false }}
            />
          )}
        />
      </PostJobField>

      <PostJobField name="showPayBy">
        <Controller
          name="showPayBy"
          control={control}
          render={({ field, fieldState }) => (
            <ChoiceCardGroup
              label="Pay Type"
              options={JOB_SHOW_PAY_BY_OPTIONS}
              value={field.value}
              onValueChange={field.onChange}
              error={fieldState.error?.message}
            />
          )}
        />
      </PostJobField>

      <div className="grid gap-4 sm:grid-cols-2">
        <PostJobField name="minPay">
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
                  autoComplete: "off",
                  onKeyDown: onlyPositiveFloat,
                  invalid: fieldState.invalid,
                }}
              />
            )}
          />
        </PostJobField>
        <PostJobField name="maxPay">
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
                  placeholder: "e.g. 60000",
                  autoComplete: "off",
                  onKeyDown: onlyPositiveFloat,
                  invalid: fieldState.invalid,
                }}
              />
            )}
          />
        </PostJobField>
      </div>

      <PostJobField name="paymentCycle">
        <Controller
          name="paymentCycle"
          control={control}
          render={({ field, fieldState }) => (
            <SelectWithLabel
              label="Payment Cycle"
              placeholder="Select how often pay is given"
              error={fieldState.error?.message}
              comboboxProps={{
                items: JOB_PAYMENT_CYCLE_OPTIONS,
                value:
                  JOB_PAYMENT_CYCLE_OPTIONS.find(
                    (option) => option.value === field.value,
                  ) ?? null,
                onValueChange: (option) =>
                  field.onChange(option?.value ?? null),
              }}
              comboInputProps={{ showClear: false }}
            />
          )}
        />
      </PostJobField>

      <PostJobField name="doNotDisclosePay">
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
      </PostJobField>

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
    </>
  );
}
