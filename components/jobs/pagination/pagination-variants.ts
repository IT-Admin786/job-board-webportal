import { cva, type VariantProps } from "class-variance-authority";

/**
 * Tailwind variant foundation for Pagination's page/prev/next buttons
 * (mirrors pagination.module.css's `.item` / `.current` pair).
 *
 * - `current`: the active page button — solid primary fill vs. the default
 *   outlined look shared by the prev/next controls and other page numbers.
 */
export const paginationItemVariants = cva(
  "inline-flex min-h-control-md min-w-control-md items-center justify-center rounded-lg border border-border bg-card px-3 text-body-md font-medium text-primary hover:bg-primary-subtle disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-text-tertiary",
  {
    variants: {
      current: {
        true: "border-primary bg-primary text-primary-foreground hover:bg-primary-hover",
        false: "",
      },
    },
    defaultVariants: {
      current: false,
    },
  },
);

export type PaginationItemVariantsProps = VariantProps<
  typeof paginationItemVariants
>;
