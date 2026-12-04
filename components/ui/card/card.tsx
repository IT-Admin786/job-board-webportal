import type { ElementType, HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";
import {
  cardTitleVariants,
  cardVariants,
  type CardTitleVariantsProps,
  type CardVariantsProps,
} from "./card-variants";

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

interface CardTitleProps
  extends HTMLAttributes<HTMLHeadingElement>, CardTitleVariantsProps {
  /** Heading level to render. Defaults to one derived from `size`. */
  as?: "h2" | "h3" | "h4";
  children: ReactNode;
}

const CARD_TITLE_TAG = {
  sm: "h4",
  md: "h3",
  lg: "h2",
} as const;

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

export function CardTitle({
  as,
  size,
  className,
  children,
  ...rest
}: CardTitleProps) {
  const Tag = as ?? (size ? CARD_TITLE_TAG[size] : "h3");

  return (
    <Tag className={cn(cardTitleVariants({ size }), className)} {...rest}>
      {children}
    </Tag>
  );
}
