"use client";

import { CornerDownLeft, Filter, X } from "lucide-react";
import { useMemo, useState } from "react";

import { SwitchInput } from "@/components/common/switch-input/switch-input";
import { useSystemConfig } from "@/components/context/config-provider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Checkbox,
  FieldLegend,
  FieldSet,
  Slider,
} from "@/components/ui";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { useJobSearchContext } from "@/app/(public)/jobs/job-search-provider";

import { JOB_DATE_POSTED_OPTION_MAP } from "@/lib/constants";
import {
  AllJobFilters,
  JobContractTypeEnum,
  JobFilters,
  JobLocationTypeEnum,
  JobShowPayByEnum,
  type FilterGroup,
} from "@/lib/types";
import { capitalize, cn, formatMoney, removeDelimiters } from "@/lib/utils";
import { FilterPanelSkeleton } from "./filter-panel-skeleton";

type SelectedJobFilters = Partial<
  Record<keyof JobFilters, JobFilters[keyof JobFilters]>
>;

const DEFAULT_SALARY_RANGE: [number, number] = [30, 100];

export function FilterPanel() {
  return (
    <>
      <MobileFilterPanel />
      <CommonFilterPanel className="hidden lg:flex" />
    </>
  );
}

type FilterPanelProps = {
  className?: string;
};

export function MobileFilterPanel() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger
        className="lg:hidden"
        render={
          <Button
            variant="secondary"
            className="w-fit"
            trailingIcon={<Filter size={18} />}
          >
            Filter
          </Button>
        }
      />
      <DrawerContent className="max-w-2xl mx-auto">
        <CommonFilterPanel className="flex-1 overflow-y-auto" />
      </DrawerContent>
    </Drawer>
  );
}

function CommonFilterPanel({ className }: FilterPanelProps) {
  const { queryParams, setJobSearchParams, isFetching } = useJobSearchContext();
  const hoursInYear = useSystemConfig({
    key: "TOTAL_WORKING_HOURS_IN_AMERICAN_YEAR",
  });

  const {
    selectedFilters,
    defaultAccordionValue,
    queryParamSalaryRange,
    payBy: queryPayBy,
  } = useMemo(() => {
    const selectedFilters = getSelectedFiltersFromQuery(queryParams);
    const { minSalary, maxSalary, payBy } = queryParams;

    const defaultAccordionValue: string[] = [];
    FILTER_GROUPS.forEach((group) => {
      if (selectedFilters[group.fieldKey]) {
        defaultAccordionValue.push(group.id);
      }
    });

    const queryParamSalaryRange: [number, number] = [...DEFAULT_SALARY_RANGE];
    const isPayByAnnually = payBy === JobShowPayByEnum.ANNUALLY;

    if (minSalary) {
      queryParamSalaryRange[0] = isPayByAnnually
        ? minSalary / hoursInYear
        : minSalary;
    }

    if (maxSalary) {
      queryParamSalaryRange[1] = isPayByAnnually
        ? maxSalary / hoursInYear
        : maxSalary;
    }

    return {
      selectedFilters,
      defaultAccordionValue,
      queryParamSalaryRange,
      minSalary,
      maxSalary,
      payBy,
    };
  }, [queryParams, hoursInYear]);

  const calculateSalary = (salary: number, isHourly: boolean) => {
    return salary * (!isHourly ? hoursInYear : 1);
  };

  const [salaryRange, setSalaryRange] = useState<[number, number]>(
    queryParamSalaryRange,
  );
  const [payBy, setPayBy] = useState<JobShowPayByEnum | null | undefined>(
    queryPayBy,
  );

  const isHourly = useMemo(() => payBy !== JobShowPayByEnum.ANNUALLY, [payBy]);

  const onReset = () => {
    const queryParamsToDelete: JobFilters = {
      minSalary: null,
      maxSalary: null,
    };

    FILTER_GROUPS.forEach((group) => {
      queryParamsToDelete[group.fieldKey] = null;
    });

    setJobSearchParams(queryParamsToDelete);
  };

  const onToggleOption = (
    fieldKey: keyof JobFilters,
    value: string,
    isChecked: boolean,
  ) => {
    const prevSelectedFilters = selectedFilters || {};
    const prevSelectedValue = prevSelectedFilters[fieldKey];
    const isArray = Array.isArray(prevSelectedValue);

    let fieldValue: string[] | null = isChecked ? [value] : [];

    if (isArray) {
      if (isChecked) {
        fieldValue = [...prevSelectedValue, value];
      } else {
        fieldValue = prevSelectedValue.filter((v) => v !== value) ?? null;
      }
    }

    setJobSearchParams({ [fieldKey]: fieldValue });
  };

  const applySalaryFilters = () => {
    setJobSearchParams({
      minSalary: calculateSalary(salaryRange[0], isHourly),
      maxSalary: calculateSalary(salaryRange[1], isHourly),
      payBy: payBy,
    });
  };

  const clearSalaryFilters = () => {
    if (queryParams.minSalary || queryParams.maxSalary) {
      setJobSearchParams({ minSalary: null, maxSalary: null, payBy: null });
    }
  };

  return (
    <aside
      className={cn("flex flex-col gap-5 p-4 lg:p-0 lg:w-sidebar", className)}
      aria-label="Job filters"
    >
      {isFetching ? (
        <FilterPanelSkeleton />
      ) : (
        <>
          <div className="flex items-center justify-between shrink-1">
            <h2 className="text-heading-lg font-bold text-foreground">
              Filters
            </h2>
            <Button
              type="button"
              onClick={onReset}
              variant="tertiary"
              size="sm"
            >
              Reset
            </Button>
          </div>

          <div className="overflow-y-auto overflow-x-hidden">
            <Accordion type="multiple" defaultValue={defaultAccordionValue}>
              {FILTER_GROUPS.map((group) => {
                return (
                  <AccordionItem value={group.id} key={group.id}>
                    <AccordionTrigger>{group.title}</AccordionTrigger>
                    <AccordionContent className="flex flex-col gap-1">
                      {group.options.map((option) => {
                        const value = selectedFilters?.[group.fieldKey];
                        const isArray = Array.isArray(value);

                        const isChecked = isArray
                          ? Boolean(
                              value.find((value) => value === option.value),
                            )
                          : false;
                        return (
                          <Checkbox
                            key={option.value}
                            label={option.label}
                            checked={isChecked}
                            onChange={(event) =>
                              onToggleOption(
                                group.fieldKey,
                                option.value,
                                event.target.checked,
                              )
                            }
                          />
                        );
                      })}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>

            <FieldSet className="pt-4 gap-2">
              <div className="flex items-center gap-2 justify-between whitespace-nowrap">
                <FieldLegend>Salary Range</FieldLegend>
              </div>

              <SwitchInput
                startLabel={payBy ? capitalize(payBy) : "Hourly"}
                checked={isHourly}
                switchContainerClassName="justify-between"
                onCheckedChange={(checked) => {
                  if (checked) {
                    setPayBy(JobShowPayByEnum.HOURLY);
                  } else {
                    setPayBy(JobShowPayByEnum.ANNUALLY);
                  }
                }}
                className="mb-4 mt-2"
              />

              <Slider
                defaultValue={salaryRange}
                max={200}
                onValueCommit={(val: [number, number]) => setSalaryRange(val)}
              />

              <p className="text-caption flex justify-between gap-2">
                <span>
                  Min{" "}
                  <strong>
                    {formatMoney(calculateSalary(salaryRange[0], isHourly))}
                  </strong>
                </span>
                <span>
                  Max{" "}
                  <strong>
                    {formatMoney(calculateSalary(salaryRange[1], isHourly))}
                  </strong>
                </span>
              </p>

              <div className="flex justify-end items-center gap-2 mt-2">
                <Button
                  variant="primary"
                  className="grow-1"
                  size="sm"
                  onClick={applySalaryFilters}
                  trailingIcon={<CornerDownLeft size={18} />}
                >
                  Apply Range
                </Button>

                <Button
                  variant="secondary"
                  className="grow-1"
                  size="sm"
                  onClick={clearSalaryFilters}
                  trailingIcon={<X size={18} />}
                >
                  Clear
                </Button>
              </div>
            </FieldSet>
          </div>
        </>
      )}
    </aside>
  );
}

const getSelectedFiltersFromQuery = (
  queryParams: AllJobFilters,
): SelectedJobFilters => {
  const keys = FILTER_GROUPS.map((group) => group.fieldKey);
  const selectedFilters: SelectedJobFilters = {};

  Object.entries(queryParams).forEach(([key, value]) => {
    const foundKey = keys.find((k) => k === key);

    if (foundKey && value && Array.isArray(value)) {
      selectedFilters[foundKey] = value;
    }
  });

  return selectedFilters;
};

const FILTER_GROUPS: FilterGroup[] = [
  {
    id: "job-list-contract-type",
    fieldKey: "contractType",
    title: "Contract Type",
    options: Object.values(JobContractTypeEnum).map((value) => ({
      label: removeDelimiters(capitalize(value), "_"),
      value,
    })),
  },
  {
    id: "job-list-location-type",
    fieldKey: "locationType",
    title: "Location Type",
    options: Object.values(JobLocationTypeEnum).map((value) => ({
      label: removeDelimiters(capitalize(value), "_"),
      value,
    })),
  },
  {
    id: "job-list-date-posted",
    fieldKey: "postedDateAfter",
    title: "Date Posted",
    options: Object.entries(JOB_DATE_POSTED_OPTION_MAP).map(
      ([value, label]) => ({
        label,
        value,
      }),
    ),
  },
];
