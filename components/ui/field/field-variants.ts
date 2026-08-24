import { cva, type VariantProps } from "class-variance-authority";

export const fieldVariants = cva(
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

export type FieldVariantsProps = VariantProps<typeof fieldVariants>;

export const fieldLegendVariants = cva("mb-1.5 font-semibold text-foreground", {
  variants: {
    variant: {
      legend: "text-body-md",
      label: "text-body-sm",
    },
  },
  defaultVariants: {
    variant: "legend",
  },
});

export type FieldLegendVariantsProps = VariantProps<typeof fieldLegendVariants>;
