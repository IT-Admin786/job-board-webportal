"use client";

import { useState } from "react";

import {
  Checkbox,
  Input,
  ChevronDownIcon,
  ChevronUpIcon,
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
      <button
        type="button"
        className="flex min-h-11 w-full items-center justify-between text-foreground"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="text-body-md font-semibold">{group.title}</span>
        {open ? <ChevronUpIcon size={18} /> : <ChevronDownIcon size={18} />}
      </button>
      {open ? (
        <fieldset id={bodyId} className="flex flex-col gap-1 pt-2">
          <legend className="sr-only">{group.title}</legend>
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
        </fieldset>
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
        <button
          type="button"
          className="min-h-8 text-body-sm font-semibold text-primary"
          onClick={onReset}
        >
          Reset
        </button>
      </div>

      {groups.map((group) => (
        <CollapsibleGroup
          key={group.id}
          group={group}
          onToggleOption={onToggleOption}
        />
      ))}

      {showSalaryRange ? (
        <fieldset className="border-t border-border pt-4">
          <legend className="text-body-md font-semibold text-foreground">
            Salary Range
          </legend>
          <div className="grid grid-cols-2 gap-3 pt-2">
            <label className="flex flex-col gap-1 text-caption text-muted-foreground">
              Min ($)
              <Input type="number" placeholder="Min" min={0} />
            </label>
            <label className="flex flex-col gap-1 text-caption text-muted-foreground">
              Max ($)
              <Input type="number" placeholder="Max" min={0} />
            </label>
          </div>
        </fieldset>
      ) : null}
    </aside>
  );
}
