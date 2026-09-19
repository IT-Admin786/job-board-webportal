import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { badgeVariants, type BadgeVariantsProps } from "./badge-variants";

type BadgeTone = NonNullable<BadgeVariantsProps["tone"]>;
type BadgeShape = NonNullable<BadgeVariantsProps["shape"]>;

interface BadgeProps {
  tone?: BadgeTone;
  shape?: BadgeShape;
  /** Optional leading icon so status is not conveyed by color alone. */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Badge({
  tone = "neutral",
  shape = "default",
  icon,
  className,
  children,
}: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ tone, shape }), className)}>
      {icon ? <span className="inline-flex">{icon}</span> : null}
      {children}
    </span>
  );
}
