import type { ElementType, HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { cardVariants } from "./card-variants";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Element to render. Defaults to a semantic <article>. */
  as?: ElementType;
  padded?: boolean;
  raised?: boolean;
  interactive?: boolean;
  selected?: boolean;
  children: ReactNode;
}

export function Card({
  as: Tag = "article",
  padded = true,
  raised = false,
  interactive = false,
  selected = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <Tag
      className={cn(
        cardVariants({ padded, raised, interactive, selected }),
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
