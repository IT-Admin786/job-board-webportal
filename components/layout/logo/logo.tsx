import type { Route } from "next";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface LogoProps {
  /** Product/brand name shown as the wordmark. */
  brandName?: string;
  href?: Route;
  className?: string;
  wordmarkClassName?: string;
}

/**
 * Rolenaro brand lockup: a "circle-x" badge plus wordmark. The badge is an
 * inline SVG (no icon package, no exported asset needed).
 */
export function Logo({
  brandName = "Rolenaro",
  href = "/",
  className,
  wordmarkClassName,
}: LogoProps) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2", className)}
      aria-label={brandName}
    >
      <span
        className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
        aria-hidden="true"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          focusable="false"
        >
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
          <path
            d="m9 9 6 6M15 9l-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={cn(
          "text-(length:--text-heading-lg) leading-(--text-heading-lg--line-height) tracking-(--text-heading-lg--letter-spacing) font-bold text-foreground",
          wordmarkClassName,
        )}
      >
        {brandName}
      </span>
    </Link>
  );
}
