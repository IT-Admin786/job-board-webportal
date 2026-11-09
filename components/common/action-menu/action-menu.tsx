"use client";

import { EllipsisVertical, LucideIcon } from "lucide-react";

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";

import { ActionOption } from "@/lib/types";

interface ActionMenuProps {
  options: ActionOption[];
  icon?: LucideIcon;
  ariaLabel?: string;
  align?: "start" | "end";
  tooltip?: string;
}

export function ActionMenu({
  options,
  icon: Icon = EllipsisVertical,
  ariaLabel = "Open actions menu",
  align = "end",
  tooltip,
}: ActionMenuProps) {
  const trigger = (
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="icon-sm" aria-label={ariaLabel}>
        <Icon className="size-4" />
      </Button>
    </DropdownMenuTrigger>
  );

  return (
    <DropdownMenu>
      {tooltip ? (
        <Tooltip>
          <TooltipTrigger asChild>{trigger}</TooltipTrigger>
          <TooltipContent>{tooltip}</TooltipContent>
        </Tooltip>
      ) : (
        trigger
      )}
      <DropdownMenuContent align={align} className="w-auto min-w-44">
        {options.map((option) => (
          <DropdownMenuItem
            key={option.label}
            variant={option.variant}
            disabled={option.disabled}
            onSelect={option.onClick}
            className="cursor-pointer"
          >
            {option.icon && <option.icon className="size-4" />}
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
