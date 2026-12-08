"use client";

import type { ComponentProps } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";

import type { SelectOption } from "@/lib/types";
import { cn } from "@/lib/utils";

interface CommonSelectProps extends Omit<
  ComponentProps<typeof Select>,
  "children"
> {
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  /** Labels the trigger; the Select root renders no element to put it on. */
  "aria-label"?: string;
}

export function CommonSelect({
  options,
  placeholder,
  className,
  "aria-label": ariaLabel,
  ...props
}: CommonSelectProps) {
  return (
    <Select {...props}>
      <SelectTrigger
        aria-label={ariaLabel}
        className={cn("min-h-control-md", className)}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={String(option.value)}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
