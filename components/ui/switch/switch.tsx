"use client";

import { Switch as RadixSwitch } from "radix-ui";

import { cn } from "@/lib/utils";

export function Switch({
  checked,
  onCheckedChange,
  className,
  ...props
}: RadixSwitch.SwitchProps) {
  return (
    <RadixSwitch.Root
      className={cn("SwitchRoot", className)}
      checked={checked}
      onCheckedChange={onCheckedChange}
      {...props}
    >
      <RadixSwitch.Thumb className="SwitchThumb" />
    </RadixSwitch.Root>
  );
}
