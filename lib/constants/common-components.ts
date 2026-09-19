import { cva, VariantProps } from "class-variance-authority";

export const FIELD_LEGEND_VARIANTS = cva("mb-1.5 font-semibold text-foreground", {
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

export type FieldLegendVariantsProps = VariantProps<typeof FIELD_LEGEND_VARIANTS>;

export const SIZE_HEIGHT_VARIANTS = cva("", {
    variants: {
        size: {
            sm: "min-h-control-sm",
            md: "min-h-control-md",
            lg: "min-h-control-lg",
        },
        offset: {
            sm: "12",
            md: "12",
            lg: "14",
        },
    },
    defaultVariants: {
        size: "md",
        offset: "md",
    },
});
