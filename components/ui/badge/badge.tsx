import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { badgeVariants, type BadgeVariantsProps } from "./badge-variants";

export type BadgeTone = NonNullable<BadgeVariantsProps["tone"]>;

export interface BadgeProps {
  tone?: BadgeTone;
  /** Optional leading icon so status is not conveyed by color alone. */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Badge({
  tone = "neutral",
  icon,
  className,
  children,
}: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone }), className)}>
      {icon ? <span className="inline-flex">{icon}</span> : null}
      {children}
    </span>
  );
}
