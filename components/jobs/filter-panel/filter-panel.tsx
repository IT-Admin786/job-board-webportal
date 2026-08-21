"use client";

import { useState } from "react";

import {
  Checkbox,
  Input,
  ChevronDownIcon,
  ChevronUpIcon,
  Button,
  Field,
  FieldSet,
  FieldLegend,
  FieldLabel,
} from "@/components/ui";
import { cn } from "@/lib/utils";

interface FilterOption {
  id: string;
  label: string;
  checked?: boolean;
}

interface FilterGroup {
  id: string;
  title: string;
  options: FilterOption[];
}

interface FilterPanelProps {
  groups: FilterGroup[];
  /** Whether to render the salary min/max range group. */
  showSalaryRange?: boolean;
  onToggleOption?: (
    _groupId: string,
    _optionId: string,
    _checked: boolean,
  ) => void;
  onReset?: () => void;
  className?: string;
}

function CollapsibleGroup({
  group,
  onToggleOption,
}: {
  group: FilterGroup;
  onToggleOption?: FilterPanelProps["onToggleOption"];
}) {
  const [open, setOpen] = useState(true);
  const bodyId = `filter-group-${group.id}`;

  return (
    <div className="border-t border-border pt-4">
      <Button
        type="button"
        className="flex min-h-11 w-full items-center justify-between text-foreground"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="text-body-md font-semibold">{group.title}</span>
        {open ? <ChevronUpIcon size={18} /> : <ChevronDownIcon size={18} />}
      </Button>
      {open ? (
        <FieldSet id={bodyId} className="gap-1 pt-2">
          <FieldLegend variant="label" className="sr-only">
            {group.title}
          </FieldLegend>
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
        </FieldSet>
      ) : null}
    </div>
  );
}

export function FilterPanel({
  groups,
  showSalaryRange = false,
  onToggleOption,
  onReset,
  className,
}: FilterPanelProps) {
  return (
    <aside
      className={cn("flex flex-col gap-5", className)}
      aria-label="Job filters"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-heading-lg font-bold text-foreground">Filters</h2>
        <Button
          type="button"
          className="min-h-8 text-body-sm font-semibold text-primary"
          onClick={onReset}
        >
          Reset
        </Button>
      </div>

      {groups.map((group) => (
        <CollapsibleGroup
          key={group.id}
          group={group}
          onToggleOption={onToggleOption}
        />
      ))}

      {showSalaryRange ? (
        <FieldSet className="border-t border-border pt-4">
          <FieldLegend>Salary Range</FieldLegend>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Field>
              <FieldLabel htmlFor="salary-min" className="text-caption">
                Min ($)
              </FieldLabel>
              <Input id="salary-min" type="number" placeholder="Min" min={0} />
            </Field>
            <Field>
              <FieldLabel htmlFor="salary-max" className="text-caption">
                Max ($)
              </FieldLabel>
              <Input id="salary-max" type="number" placeholder="Max" min={0} />
            </Field>
          </div>
        </FieldSet>
      ) : null}
    </aside>
  );
}
