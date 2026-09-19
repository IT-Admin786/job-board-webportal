"use client";

import { useState } from "react";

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

import type { FilterGroup } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FilterPanelProps {
  groups: FilterGroup[];
  /** Whether to render the salary min/max range group. */
  showSalaryRange?: boolean;
  onToggleOption?: (
    groupId: string,
    optionId: string,
    checked: boolean,
  ) => void;
  onReset?: () => void;
  className?: string;
}

export function FilterPanel({
  groups,
  showSalaryRange = false,
  onToggleOption,
  onReset,
  className,
}: FilterPanelProps) {
  const [salaryRange, setSalaryRange] = useState<[number, number]>([30, 50]);
  return (
    <aside
      className={cn("flex flex-col gap-5", className)}
      aria-label="Job filters"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-heading-lg font-bold text-foreground">Filters</h2>
        <Button type="button" onClick={onReset} variant="tertiary" size="sm">
          Reset
        </Button>
      </div>

      <Accordion type="multiple" defaultValue={groups.map((group) => group.id)}>
        {groups.map((group) => (
          <AccordionItem value={group.id} key={group.id}>
            <AccordionTrigger>{group.title}</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-1">
              {group.options.map((option) => (
                <Checkbox
                  key={option.id}
                  label={option.label}
                  defaultChecked={option.checked}
                  onChange={(event) =>
                    onToggleOption?.(group.id, option.id, event.target.checked)
                  }
                />
              ))}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {showSalaryRange ? (
        <FieldSet className="border-t border-border pt-4">
          <FieldLegend>Salary Range</FieldLegend>
          <Slider
            defaultValue={salaryRange}
            onValueChange={(val) => setSalaryRange(val as [number, number])}
          />
          <p className="text-caption flex w-full justify-between gap-2">
            <span>
              Min <strong>${salaryRange[0]}</strong>
            </span>
            <span>
              Max <strong>${salaryRange[1]}</strong>
            </span>
          </p>
        </FieldSet>
      ) : null}
    </aside>
  );
}
