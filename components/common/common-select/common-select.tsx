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
}

export function CommonSelect({
  options,
  placeholder,
  className,
  ...props
}: CommonSelectProps) {
  return (
    <Select {...props}>
      <SelectTrigger className={cn("min-h-control-md", className)}>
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
