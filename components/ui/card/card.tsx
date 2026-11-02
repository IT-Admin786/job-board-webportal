import type { ElementType, HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { cardVariants, type CardVariantsProps } from "./card-variants";

interface CardProps extends HTMLAttributes<HTMLElement>, CardVariantsProps {
  /** Element to render. Defaults to a semantic <article>. */
  as?: ElementType;
  children: ReactNode;
}

interface CardHeaderProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({
  as: Tag = "article",
  edge = "rounded",
  tone = "surface",
  padded = "md",
  raised = false,
  interactive = false,
  selected = false,
  layout = "none",
  align = "start",
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <Tag
      className={cn(
        cardVariants({
          edge,
          tone,
          padded,
          raised,
          interactive,
          selected,
          layout,
          align,
        }),
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({ className, children, ...rest }: CardHeaderProps) {
  return (
    <div
      className={cn("text-heading-sm font-bold text-foreground", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardContent({
  className,
  children,
  ...rest
}: CardContentProps) {
  return (
    <div className={cn("text-body-md", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children, ...rest }: CardHeaderProps) {
  return (
    <h3 className={cn("font-semibold text-foreground", className)} {...rest}>
      {children}
    </h3>
  );
}
