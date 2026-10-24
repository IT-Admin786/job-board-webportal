import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";

import { DropdownMenuItem } from "@/components/ui";

import { cn } from "@/lib/utils";

interface IconMenuItemProps extends ComponentProps<typeof DropdownMenuItem> {
  icon: LucideIcon;
}

export function IconMenuItem({
  icon: Icon,
  className,
  children,
  ...props
}: IconMenuItemProps) {
  return (
    <DropdownMenuItem
      className={cn("min-h-11 gap-3 px-3 text-body-sm", className)}
      {...props}
    >
      <Icon className="text-muted-foreground" />
      {children}
    </DropdownMenuItem>
  );
}
