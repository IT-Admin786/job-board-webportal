import { ChevronRight } from "lucide-react";
import Link from "next/link";

import type { BreadcrumbProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-body-sm text-muted-foreground">
        {items.map(({ label, href }, index) => {
          const isCurrentPage = !href && index === items.length - 1;

          return (
            <li key={`${label}-${index}`} className="flex items-center gap-2">
              {index > 0 && (
                <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
              )}
              {href ? (
                <Link href={href} className="text-primary hover:underline">
                  {label}
                </Link>
              ) : (
                <span
                  aria-current={isCurrentPage ? "page" : undefined}
                  className={cn(isCurrentPage && "text-foreground")}
                >
                  {label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
