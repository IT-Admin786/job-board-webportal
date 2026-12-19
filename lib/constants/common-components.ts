import { cva, VariantProps } from "class-variance-authority";

export const PAGINATION_ELLIPSIS = "ellipsis" as const;

export const FIELD_LEGEND_VARIANTS = cva(
  "mb-1.5 font-semibold text-foreground",
  {
    variants: {
      variant: {
        legend: "text-body-md",
        label: "text-body-sm",
      },
    },
    defaultVariants: {
      variant: "legend",
    },
  },
);

export const FIELD_VARIANTS = cva(
  "group/field flex w-full gap-2 data-[invalid=true]:text-destructive",
  {
    variants: {
      orientation: {
        vertical: "flex-col",
        horizontal: "flex-row items-center",
      },
    },
    defaultVariants: {
      orientation: "vertical",
    },
  },
);

export type FieldLegendVariantsProps = VariantProps<
  typeof FIELD_LEGEND_VARIANTS
>;

export const SIZE_HEIGHT_VARIANTS = cva("", {
  variants: {
    size: {
      sm: "min-h-control-sm",
      md: "min-h-control-md",
      lg: "min-h-control-lg",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const DETAIL_ROW_VALUE_VARIANTS = cva("text-right", {
  variants: {
    variant: {
      normal: "font-normal text-foreground",
      bold: "font-semibold text-foreground",
      link: "font-medium text-primary hover:underline",
    },
  },
  defaultVariants: {
    variant: "normal",
  },
});

/** Look of a tab; the selected one has data-state="active". Shared by TabsTrigger and link tabs. */
export const TAB_TRIGGER_CLASSES =
  "group inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 border-transparent pb-3 text-body-md font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=active]:border-primary data-[state=active]:text-primary";
